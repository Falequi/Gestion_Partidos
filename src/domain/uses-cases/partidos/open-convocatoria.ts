import { PartidoRepository } from '../../repositories/partido.repository';

export interface OpenConvocatoriaUseCase {
    execute(id_partido: number, limite_pago?: string): Promise<{ mensaje: string }>
}

export class OpenConvocatoria implements OpenConvocatoriaUseCase {
    constructor(private readonly repository: PartidoRepository) { }

    execute(id_partido: number, limite_pago?: string): Promise<{ mensaje: string }> {
        return this.repository.openConvocatoria(id_partido, limite_pago);
    }
}
