

export class UpdateTipoPartidoDto {

    private constructor(
        public readonly id: number,
        public readonly tipo: string,
        public readonly descripcion: string,
    ) { }

    get values() {

        const returnObj: { [key: string]: any } = {};

        if (this.tipo) returnObj.tipo = this.tipo;
        if (this.descripcion) returnObj.descripcion = this.descripcion;
                
        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateTipoPartidoDto?] {

        const { id,tipo,descripcion } = props;
        
        if( !id || isNaN (Number(id))) return ['id must be a valid number'];

        return [undefined,
            new UpdateTipoPartidoDto(id,tipo,descripcion)];
    }

}

