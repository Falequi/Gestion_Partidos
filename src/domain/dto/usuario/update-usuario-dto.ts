


export class UpdateUsuarioDto {

    private constructor(
        public readonly id: number,
        public readonly email: string,
        public readonly password: string,
        public readonly roles: string[],
        public readonly fecha_creacion: string,
        public readonly activo: boolean,
    ) { }

    get values() {

        const returnObj: { [key: string]: any } = {};

        if (this.email!= undefined) returnObj.email = this.email;
        if (this.password!= undefined) returnObj.password = this.password;
        if (this.roles!= undefined) returnObj.roles = this.roles;
        if (this.fecha_creacion!= undefined) returnObj.fecha_creacion = this.fecha_creacion;
        if (this.activo!= undefined) returnObj.activo = this.activo;
        
        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateUsuarioDto?] {

        const { id, email, password, roles, fecha_creacion, activo } = props;
                
        return [undefined,
            new UpdateUsuarioDto(id, email, password, roles, fecha_creacion, activo)];
    }

}

