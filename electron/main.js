const { app, BrowserWindow, dialog, ipcMain, screen } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const Database = require('better-sqlite3');

let db = null;
let mainWindow = null;
let databasePath = null;
const titleBarThemes = {
  light: { color: '#F3F6FC', symbolColor: '#4B5563', height: 40 },
  dark: { color: '#0F172A', symbolColor: '#CBD5E1', height: 40 },
};

ipcMain.on('window:set-theme', (_event, isDark) => {
  if (typeof isDark !== 'boolean' || process.platform === 'darwin' || !mainWindow || mainWindow.isDestroyed()) {
    return;
  }

  mainWindow.setTitleBarOverlay(titleBarThemes[isDark ? 'dark' : 'light']);
});

function openDatabase() {
  databasePath = path.join(app.getPath('userData'), 'columbario-sr.db');
  db = new Database(databasePath);
  migrate(db);
  return db;
}

function migrate(database) {
  database.pragma('foreign_keys = ON');

  database.exec(`
    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS nichos (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL UNIQUE,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      death_date TEXT NOT NULL,
      entry_date TEXT NOT NULL,
      cession_end_date TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      contact_phone TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS finalizaciones (
      id TEXT PRIMARY KEY,
      nicho_id TEXT NOT NULL,
      nicho_code TEXT NOT NULL,
      deceased_name TEXT NOT NULL,
      cession_end_date TEXT NOT NULL,
      created_at TEXT NOT NULL,
      viewed INTEGER NOT NULL DEFAULT 0 CHECK (viewed IN (0, 1)),
      dismissed INTEGER NOT NULL DEFAULT 0 CHECK (dismissed IN (0, 1)),
      UNIQUE (nicho_id, cession_end_date)
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      id TEXT PRIMARY KEY,
      notice_period TEXT NOT NULL,
      theme TEXT NOT NULL,
      accent TEXT NOT NULL
    );

    INSERT OR IGNORE INTO app_settings (id, notice_period, theme, accent)
    VALUES ('global', '1-month', 'system', 'green');
  `);
}

function assertReadOnly(sql) {
  if (!/^\s*SELECT\b/i.test(sql)) {
    throw new Error('Solo se permiten consultas SELECT.');
  }
}

function assertAllowedWrite(sql) {
  const match = /^\s*(?:INSERT(?:\s+OR\s+IGNORE)?\s+INTO|UPDATE|DELETE\s+FROM)\s+(nichos|finalizaciones|app_settings)\b/i.exec(sql);
  if (!match) {
    throw new Error('Solo se permiten escrituras en las tablas autorizadas.');
  }
  const table = match[1].toLowerCase();
  return table === 'nichos' ? 'nicho' : table === 'finalizaciones' ? 'finalizacion' : 'app';
}

function notifyChanged(entity) {
  for (const window of BrowserWindow.getAllWindows()) {
    window.webContents.send('db:changed', { entity });
  }
}

ipcMain.handle('db:query', (_event, sql, params) => {
  assertReadOnly(sql);
  return db.prepare(sql).all(...(params ?? []));
});

ipcMain.handle('db:execute', (_event, sql, params) => {
  const entity = assertAllowedWrite(sql);
  const result = db.prepare(sql).run(...(params ?? []));
  notifyChanged(entity);
  return {
    changes: result.changes,
    lastInsertRowid: Number(result.lastInsertRowid),
  };
});

ipcMain.handle('backup:export', async () => {
  const date = new Date().toISOString().slice(0, 10);
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Guardar copia de seguridad',
    defaultPath: path.join(app.getPath('documents'), `columbario-sr-${date}.db`),
    filters: [{ name: 'Base de datos SQLite', extensions: ['db'] }],
  });
  if (result.canceled || !result.filePath) {
    return 'cancelled';
  }

  await db.backup(result.filePath);
  return 'completed';
});

function assertBackupSchema(backup) {
  if (backup.pragma('integrity_check', { simple: true }) !== 'ok') {
    throw new Error('La copia de seguridad no supera la comprobación de integridad.');
  }

  const requiredColumns = {
    nichos: ['id', 'code', 'first_name', 'last_name', 'death_date', 'entry_date', 'cession_end_date', 'contact_name', 'contact_phone', 'notes'],
    finalizaciones: ['id', 'nicho_id', 'nicho_code', 'deceased_name', 'cession_end_date', 'created_at', 'viewed', 'dismissed'],
  };
  for (const [table, columns] of Object.entries(requiredColumns)) {
    const actualColumns = backup.prepare(`PRAGMA table_info(${table})`).all().map(column => column.name);
    if (!columns.every(column => actualColumns.includes(column))) {
      throw new Error(`La copia de seguridad no contiene una tabla ${table} compatible.`);
    }
  }

  const settingsColumns = backup.prepare('PRAGMA table_info(app_settings)').all().map(column => column.name);
  if (settingsColumns.length > 0) {
    const requiredSettingsColumns = ['id', 'notice_period', 'theme', 'accent'];
    if (!requiredSettingsColumns.every(column => settingsColumns.includes(column))) {
      throw new Error('La configuración de la copia de seguridad no es compatible.');
    }
    const settings = backup.prepare("SELECT notice_period, theme, accent FROM app_settings WHERE id = 'global'").get();
    if (
      !settings ||
      !['15-days', '1-month', '2-months', '3-months'].includes(settings.notice_period) ||
      !['system', 'light', 'dark'].includes(settings.theme) ||
      !['green', 'blue', 'burgundy'].includes(settings.accent)
    ) {
      throw new Error('La configuración de la copia de seguridad no es válida.');
    }
  }

  return settingsColumns.length > 0;
}

ipcMain.handle('backup:restore', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Seleccionar copia de seguridad',
    properties: ['openFile'],
    filters: [{ name: 'Base de datos SQLite', extensions: ['db'] }],
  });
  if (result.canceled || result.filePaths.length === 0) {
    return 'cancelled';
  }

  const backupPath = result.filePaths[0];
  if (path.resolve(backupPath) === path.resolve(databasePath)) {
    throw new Error('No se puede restaurar la base de datos actualmente abierta.');
  }

  const backup = new Database(backupPath, { readonly: true, fileMustExist: true });
  let includesSettings;
  try {
    includesSettings = assertBackupSchema(backup);
  } finally {
    backup.close();
  }

  const safetyPath = path.join(app.getPath('userData'), `columbario-sr-before-restore-${Date.now()}.db`);
  await db.backup(safetyPath);
  db.prepare('ATTACH DATABASE ? AS restore_source').run(backupPath);
  try {
    const restore = db.transaction(() => {
      db.exec(`
        DELETE FROM finalizaciones;
        DELETE FROM nichos;
        INSERT INTO nichos (
          id, code, first_name, last_name, death_date, entry_date, cession_end_date,
          contact_name, contact_phone, notes
        )
        SELECT id, code, first_name, last_name, death_date, entry_date, cession_end_date,
          contact_name, contact_phone, notes FROM restore_source.nichos;
        INSERT INTO finalizaciones (
          id, nicho_id, nicho_code, deceased_name, cession_end_date, created_at, viewed, dismissed
        )
        SELECT id, nicho_id, nicho_code, deceased_name, cession_end_date, created_at, viewed, dismissed
        FROM restore_source.finalizaciones;
      `);
      if (includesSettings) {
        db.exec(`
          DELETE FROM app_settings;
          INSERT INTO app_settings (id, notice_period, theme, accent)
          SELECT id, notice_period, theme, accent FROM restore_source.app_settings;
        `);
      } else {
        db.exec(`
          DELETE FROM app_settings;
          INSERT INTO app_settings (id, notice_period, theme, accent)
          VALUES ('global', '1-month', 'system', 'green');
        `);
      }
    });
    restore();
  } finally {
    db.exec('DETACH DATABASE restore_source');
  }

  notifyChanged('nicho');
  notifyChanged('finalizacion');
  notifyChanged('app');
  return 'completed';
});

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  mainWindow = new BrowserWindow({
    width,
    height,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'hidden',
    titleBarOverlay:
      process.platform === 'darwin'
        ? false
        : titleBarThemes.light,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const directPath = path.join(__dirname, '..', 'dist', 'browser', 'index.html');
  const nestedPath = path.join(__dirname, '..', 'dist', 'browser', 'browser', 'index.html');
  const distPath = fs.existsSync(nestedPath) ? nestedPath : directPath;
  if (fs.existsSync(distPath)) {
    mainWindow.loadFile(distPath);
  } else {
    mainWindow.loadURL('http://localhost:4200');
  }
}

app.whenReady().then(() => {
  openDatabase();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
