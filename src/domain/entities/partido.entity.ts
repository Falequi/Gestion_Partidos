



export class PartidoEntity {

  constructor(
    public id: number,
    public id_tipo: number,
    public fecha: string,
    public lugar: string,
    public hora: string,
    public convocatoria_abierta?: boolean,
    public limite_pago?: string,
    public max_jugadores?: number,
    public min_jugadores?: number,
    public estado_convocatoria?: string,

  ) { }

  public static fromObject(object: { [key: string]: any }): PartidoEntity {

    const { id, id_tipo, fecha, lugar, hora, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria } = object;


    if (!id) throw 'Id is required';

    return new PartidoEntity(id, id_tipo, fecha, lugar, hora, convocatoria_abierta, limite_pago, max_jugadores, min_jugadores, estado_convocatoria);
  }
}


