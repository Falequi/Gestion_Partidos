



export class PartidoJugadoresEntity {
    constructor(
        public id:              number,
        public id_jugador:      number,
        public id_partido:      number,
        public equipo:          string,
        public tarjeta_amarilla?:number,
        public tarjeta_roja?:    number,
        public goles?:           number,
        public autogoles?:       number,
        public comentarios?:     string,
        public calificacion?:    number,
        public goles_arquero?:   number,
        public dt_ganador?:      number,
        public estado_pago?:     boolean,
        public convocado?:       boolean,
        public fecha_confirmacion?: string,
        public fecha_pago?:       string,
        public monto_pagado?:     number,
        public orden_pago?:       number,
        public llego?:            string,
        public multa_aplicada?:   number,
        public rol_partido?:      string,
    ) { }

    public static fromObject(object: { [key: string]: any }): PartidoJugadoresEntity {
        
        const { id, id_jugador, id_partido, equipo,
            tarjeta_amarilla, tarjeta_roja, goles,
            autogoles, comentarios, calificacion,
            goles_arquero, dt_ganador, estado_pago,
            convocado, fecha_confirmacion, fecha_pago, monto_pagado, orden_pago, llego, multa_aplicada, rol_partido
        } = object;

        //if ( !id ) throw 'Id is required';

        return new PartidoJugadoresEntity(
            id, id_jugador, id_partido, equipo,
            tarjeta_amarilla, tarjeta_roja, goles,
            autogoles, comentarios, calificacion,
            goles_arquero, dt_ganador, estado_pago,
            convocado, fecha_confirmacion, fecha_pago, monto_pagado, orden_pago, llego, multa_aplicada, rol_partido);

    }
}