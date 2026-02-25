

export class CreatePartidoDto {

    private constructor(
        public readonly fecha: string,
        public readonly lugar: string,
        public readonly hora: string,
        public readonly id_tipo: number, 
        public readonly convocatoria_abierta?: boolean,
        public readonly limite_pago?: string,
        public readonly max_jugadores?: number,
        public readonly min_jugadores?: number,
        public readonly estado_convocatoria?: string,
    ) { }
 
    static create(props: { [key: string]: any }): [string?, CreatePartidoDto?] {

        const { fecha,lugar,hora,id_tipo, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria } = props;

        if (!fecha) return ['Fecha is required', undefined];
        
        return [undefined,
            new CreatePartidoDto( fecha,lugar,hora,id_tipo, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria)];
    }
    
}

