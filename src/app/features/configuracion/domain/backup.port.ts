export type BackupOperationResult = 'cancelled' | 'completed';

export interface BackupPort {
  export(): Promise<BackupOperationResult>;
  restore(): Promise<BackupOperationResult>;
}