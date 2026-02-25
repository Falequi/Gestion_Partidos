import { PartidoJugadoresRepository } from '../../repositories/partidojugadores.repository';

export interface ConfirmConvocatoriaUseCase {
    execute(id_partido: number, id_jugador: number, fecha_confirmacion?: string): Promise<{ mensaje: string }>
}

export class ConfirmConvocatoria implements ConfirmConvocatoriaUseCase {
    constructor(private readonly repository: PartidoJugadoresRepository) { }

    execute(id_partido: number, id_jugador: number, fecha_confirmacion?: string): Promise<{ mensaje: string }> {
        return this.repository.confirmConvocatoria(id_partido, id_jugador, fecha_confirmacion);
    }
}
