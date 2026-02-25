export class TipoPartidoEntity {

  constructor(
    public id: number,
    public tipo: string,
    public descripcion: string,
    ) { }

  public static fromObject(object: { [key: string]: any }): TipoPartidoEntity {

    const { id, tipo, descripcion } = object;


    if (!id) throw 'Id is required';

    return new TipoPartidoEntity(id, tipo, descripcion);
  }
}


