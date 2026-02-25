import { PartidoJugadoresRepository } from '../../repositories/partidojugadores.repository';

export interface MarkPagoUseCase {
    execute(id_partido: number, id_jugador: number, monto: number, fecha_pago?: string): Promise<{ mensaje: string }>
}

export class MarkPago implements MarkPagoUseCase {
    constructor(private readonly repository: PartidoJugadoresRepository) { }

    execute(id_partido: number, id_jugador: number, monto: number, fecha_pago?: string): Promise<{ mensaje: string }> {
        return this.repository.markPago(id_partido, id_jugador, monto, fecha_pago);
    }
}
