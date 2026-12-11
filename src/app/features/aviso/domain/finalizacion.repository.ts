import type { Finalizacion } from './finalizacion.entity';

export interface FinalizacionRepository {
  findAll(): Promise<Finalizacion[]>;
  save(finalizacion: Finalizacion): Promise<void>;
  markAsViewed(id: string): Promise<void>;
  dismiss(id: string): Promise<void>;
}