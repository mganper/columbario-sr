import type { Nicho } from './nicho.entity';

export interface NichoRepository {
  findAll(): Promise<Nicho[]>;
  findById(id: string): Promise<Nicho | null>;
  findByCode(code: string): Promise<Nicho | null>;
  save(nicho: Nicho): Promise<void>;
  delete(id: string): Promise<void>;
}
