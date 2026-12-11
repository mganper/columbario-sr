export interface FinalizacionSnapshot {
  id: string;
  nichoId: string;
  nichoCode: string;
  deceasedName: string;
  cessionEndDate: string;
  createdAt: string;
  viewed: boolean;
}

export class Finalizacion {
  private state: FinalizacionSnapshot;

  private constructor(snapshot: FinalizacionSnapshot) {
    this.state = snapshot;
  }

  static create(snapshot: FinalizacionSnapshot): Finalizacion {
    return new Finalizacion(snapshot);
  }

  static reconstitute(snapshot: FinalizacionSnapshot): Finalizacion {
    return new Finalizacion(snapshot);
  }

  toSnapshot(): FinalizacionSnapshot {
    return { ...this.state };
  }

  get id(): string {
    return this.state.id;
  }

  get nichoId(): string {
    return this.state.nichoId;
  }

  get nichoCode(): string {
    return this.state.nichoCode;
  }

  get deceasedName(): string {
    return this.state.deceasedName;
  }

  get cessionEndDate(): string {
    return this.state.cessionEndDate;
  }

  get createdAt(): string {
    return this.state.createdAt;
  }

  get viewed(): boolean {
    return this.state.viewed;
  }

  markAsViewed(): void {
    this.state = { ...this.state, viewed: true };
  }
}