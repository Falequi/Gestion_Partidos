

export class UpdatePartidoDto {

    private constructor(
        public readonly id: number,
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

    get values() {

        const returnObj: { [key: string]: any } = {};

        if (this.fecha) returnObj.fecha = this.fecha;
        if (this.lugar) returnObj.lugar = this.lugar;
        if (this.hora) returnObj.hora = this.hora;
        if (this.id_tipo) returnObj.id_tipo = this.id_tipo;
        if (this.convocatoria_abierta != undefined) returnObj.convocatoria_abierta = this.convocatoria_abierta;
        if (this.limite_pago != undefined) returnObj.limite_pago = this.limite_pago;
        if (this.max_jugadores != undefined) returnObj.max_jugadores = this.max_jugadores;
        if (this.min_jugadores != undefined) returnObj.min_jugadores = this.min_jugadores;
        if (this.estado_convocatoria != undefined) returnObj.estado_convocatoria = this.estado_convocatoria;
        
        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdatePartidoDto?] {

        const { id,fecha,lugar,hora,id_tipo, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria } = props;
        
            let newfechanacimiento = new Date();

        if( !id || isNaN (Number(id))) return ['id must be a valid number'];

        if (fecha) {
            newfechanacimiento = new Date(fecha)
            if(newfechanacimiento.toString() === 'Invalid Date'){
                return ['fecha must be a valid date'];
            }
        }

        return [undefined,
            new UpdatePartidoDto(id,fecha,lugar,hora,id_tipo, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria)];
    }

}

