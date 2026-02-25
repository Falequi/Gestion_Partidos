

export class CreateTipoPartidoDto {

    private constructor(
        public readonly tipo: string,
        public readonly descripcion: string,
    ) { }
 
    static create(props: { [key: string]: any }): [string?, CreateTipoPartidoDto?] {

        const { tipo,descripcion } = props;

        if (!tipo) return ['Tipo is required', undefined];
        if (!descripcion) return ['Descripcion is required', undefined];
        
        return [undefined,
            new CreateTipoPartidoDto( tipo,descripcion)];
    }
    
}

