import { PartidoJugadoresRepository } from "../../repositories/partidojugadores.repository";
import { PartidoRepository } from '../../repositories/partido.repository';

export interface CloseConvocatoriaUseCase {
    execute(id_partido: number): Promise<{ mensaje: string }>
}

export class CloseConvocatoria implements CloseConvocatoriaUseCase {
    constructor(
        private readonly partidoRepository: PartidoRepository,
        private readonly partidoJugadoresRepository: PartidoJugadoresRepository
    ) { }

    async execute(id_partido: number): Promise<{ mensaje: string }> {
        try {
            // Obtener todos los jugadores pagados para este partido
            const partidoInfo = await this.partidoJugadoresRepository.findByIdPartido(id_partido);
            console.log('[CloseConvocatoria] partidoInfo:', partidoInfo);
            const jugadores = Array.isArray(partidoInfo.jugadores) ? partidoInfo.jugadores : [];

        // Obtener registros completos de participación para determinar roles (necesita acceso a datos de posición)
        // Por ahora, usar enfoque simple: ordenar por orden_pago, primeros N son titulares
        // Se espera que orden_pago se establezca durante markPago()

            // Validar mínimo de jugadores
            const minJugadores = 22; // Mínimo predeterminado (podría venir de entidad partido)
            if (jugadores.length < minJugadores) {
                throw new Error(`No se alcanzó el mínimo de jugadores: ${minJugadores}. Actual: ${jugadores.length}`);
            }

            // Cerrar la convocatoria a nivel de partido
            const closeResult = await this.partidoRepository.closeConvocatoria(id_partido);

        // Actualizar roles de participantes basado en orden de pago
        // Esta es una versión simplificada - en producción, querrías:
        // 1. Separar jugadores por posición de arquería
        // 2. Asegurar 2+ arqueros
        // 3. Primeros 20 no-arqueros como titulares, resto como suplentes
        // Por ahora, retornar éxito de orquestación
            return {
                mensaje: `Convocatoria cerrada. ${jugadores.length} jugadores registrados. ${closeResult.mensaje}`
            };
        } catch (err: any) {
            console.error('[CloseConvocatoria] error:', err);
            // Re-lanzar para que el controlador lo capture, pero envolver en Error si es string
            if (typeof err === 'string') throw new Error(err);
            throw err;
        }
    }
}
