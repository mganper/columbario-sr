export const T = {
  appTitle: 'Columbario',

  sidebar: {
    pinExpanded: 'Fijar',
    pinIcons: 'Colapsar',
    nichos: 'Nichos',
    avisos: 'Avisos',
    configuracion: 'Configuración',
    unreadAvisos: 'Avisos sin leer',
  },

  actions: {
    edit: 'Editar',
    delete: 'Eliminar',
    save: 'Guardar',
    cancel: 'Cancelar',
    close: 'Cerrar',
    confirm: 'Confirmar',
  },

  confirm: {
    title: 'Confirmar',
    message: '¿Seguro que quieres continuar?',
  },

  empty: {
    projectReadyDescription:
      'Gestiona los nichos del columbario de la parroquia de San Roque desde el menú lateral.',
  },

  nicho: {
    list: {
      title: 'Nichos',
      new: 'Nuevo nicho',
      empty: 'No hay nichos registrados.',
      loading: 'Cargando nichos...',
      actions: 'Acciones',
    },
    fields: {
      code: 'Código',
      firstName: 'Nombre',
      lastName: 'Apellidos',
      deathDate: 'Fecha de defunción',
      entryDate: 'Fecha de entrada',
      cessionEndDate: 'Fin de la cesión',
      contactName: 'Nombre del contacto',
      contactPhone: 'Teléfono de contacto',
      notes: 'Notas / observaciones',
    },
    form: {
      createTitle: 'Nuevo nicho',
      editTitle: 'Editar nicho',
    },
    delete: {
      title: 'Eliminar nicho',
      message: '¿Seguro que quieres eliminar este nicho? Esta acción no se puede deshacer.',
    },
    messages: {
      created: 'Nicho creado correctamente.',
      updated: 'Nicho actualizado correctamente.',
      deleted: 'Nicho eliminado correctamente.',
    },
    errors: {
      load: 'No se pudieron cargar los nichos.',
      save: 'No se pudo guardar el nicho.',
      delete: 'No se pudo eliminar el nicho.',
      invalidCode: 'El código es obligatorio.',
      invalidFirstName: 'El nombre es obligatorio.',
      invalidLastName: 'Los apellidos son obligatorios.',
      invalidDeathDate: 'La fecha de defunción no es válida.',
      invalidEntryDate: 'La fecha de entrada no es válida.',
      invalidCessionEndDate: 'La fecha de fin de cesión no es válida.',
      invalidDateRange:
        'Las fechas deben estar en orden: defunción, entrada y fin de la cesión.',
      invalidContactName: 'El nombre del contacto es obligatorio.',
      invalidContactPhone: 'El teléfono de contacto no es válido.',
      duplicateCode: 'Ya existe un nicho con ese código.',
      notFound: 'No se encontró el nicho.',
    },
  },

  aviso: {
    list: {
      title: 'Avisos',
      empty: 'No hay avisos de finalización pendientes.',
      loading: 'Cargando avisos...',
    },
    item: {
      title: 'La cesión del nicho caduca próximamente',
      deceased: 'Persona difunta',
      expiration: 'Fecha de finalización',
      unread: 'Sin ver',
    },
    errors: {
      load: 'No se pudieron cargar los avisos.',
      markViewed: 'No se pudo marcar el aviso como visto.',
      dismiss: 'No se pudo eliminar el aviso.',
      startup: 'No se pudieron comprobar las cesiones próximas a finalizar.',
    },
  },

  configuration: {
    title: 'Configuración',
    description: 'Personaliza los avisos y el aspecto de la aplicación, y gestiona las copias de seguridad.',
    loading: 'Cargando configuración...',
    saving: 'Guardando...',
    noticePeriodTitle: 'Antelación de los avisos',
    noticePeriodDescription: 'Se crearán avisos para las cesiones que venzan dentro del periodo elegido.',
    noticePeriods: {
      '15-days': '15 días',
      '1-month': '1 mes',
      '2-months': '2 meses',
      '3-months': '3 meses',
    },
    themeTitle: 'Tema',
    themes: {
      system: 'Según el sistema',
      light: 'Claro',
      dark: 'Oscuro',
    },
    accentTitle: 'Color principal',
    accents: {
      green: 'Verde',
      blue: 'Azul',
      burgundy: 'Granate',
    },
    backup: {
      title: 'Copias de seguridad',
      description: 'Guarda una copia de la base de datos o restaura una copia anterior. Antes de restaurar, se conservará una copia de seguridad de los datos actuales.',
      export: 'Exportar copia',
      restore: 'Restaurar copia',
      confirmTitle: 'Restaurar copia de seguridad',
      confirmMessage: 'Los datos actuales se sustituirán por los de la copia elegida. Se conservará una copia de seguridad de los datos actuales. ¿Quieres continuar?',
    },
    messages: {
      saved: 'Configuración guardada correctamente.',
      backupExported: 'Copia de seguridad exportada correctamente.',
      backupRestored: 'Copia de seguridad restaurada correctamente.',
    },
    errors: {
      load: 'No se pudo cargar la configuración.',
      save: 'No se pudo guardar la configuración.',
      backupExport: 'No se pudo exportar la copia de seguridad.',
      backupRestore: 'No se pudo restaurar la copia de seguridad.',
    },
  },
} as const;

export type Translation = typeof T;
