export class UsuarioEntity {
    constructor(
        public id: number,
        public email: string,
        public password: string,
        public roles: string[],
        public fecha_creacion: Date,
        public activo: boolean,
        public jugadores?: any[]
    ) { }

    static fromObject(object: { [key: string]: any }): UsuarioEntity {
        const { id, email, password, roles, fecha_creacion, activo, jugadores } = object;

        if (!id) throw 'Missing id';
        if (!email) throw 'Missing email';
        if (!password) throw 'Missing password';

        return new UsuarioEntity(id, email, password, roles || ['jugador'], fecha_creacion, activo ?? true, jugadores);
    }
}
