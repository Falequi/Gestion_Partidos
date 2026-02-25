



export class JugadorEntity {

  constructor(
    public id: number,
    public id_usuario: number | null,
    public nombres: string,
    public apellidos: string,
    public nombre_corto: string,
    public cedula: string,
    public RH: string,
    public telefono: string,
    public talla_camiseta: string,
    public fecha_nacimiento: string,
    public estado: boolean,
    public tipo: string,
    public id_telegram?: string | null,
    public edad?: number | null,
    public socio?: boolean | null,
    public foto_url?: string | null,
    public fecha_registro?: string | null,
  ) { }

  public static fromObject(object: { [key: string]: any }): JugadorEntity {

    const { id, id_usuario, nombres, apellidos, nombre_corto, cedula, RH, telefono,
      talla_camiseta, fecha_nacimiento, estado, tipo, id_telegram, edad,
      socio, foto_url, fecha_registro,
    } = object;

    if (!id) throw 'id is required';
    if (!nombres) throw 'nombres is required';
    if (!apellidos) throw 'apellidos is required';
    if (!nombre_corto) throw 'nombre_corto is required';
    if (!cedula) throw 'cedula is required';
    if (!talla_camiseta) throw 'talla_camiseta is required';
    if (!fecha_nacimiento) throw 'fecha_nacimiento is required';

    return new JugadorEntity(
      id, id_usuario ?? null, nombres, apellidos, nombre_corto, cedula, RH, telefono,
      talla_camiseta, fecha_nacimiento, estado, tipo, id_telegram ?? null, edad ?? null, 
      socio ?? null, foto_url ?? null, fecha_registro ?? null
    );
  }

}


