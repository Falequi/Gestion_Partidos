import { Edad } from './calcular-edad';


export class CreateJugadorDto {

    private constructor(
        public readonly nombres: string,
        public readonly apellidos: string,
        public readonly nombre_corto: string,
        public readonly cedula: string,
        public readonly RH: string,
        public readonly telefono: string,
        public readonly talla_camiseta: string,
        public readonly fecha_nacimiento: string,
        public readonly estado: boolean,
        public readonly tipo: string,
        public readonly id_usuario?: number | null,
        public readonly id_telegram?: string | null,
        public readonly edad?: number | null,
        public readonly socio?: boolean | null,
        public readonly foto_url?: string | null,
        public readonly fecha_registro?: string | null,
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateJugadorDto?] {

        const { nombres, apellidos, nombre_corto, cedula,
            RH, telefono, talla_camiseta, fecha_nacimiento, estado, tipo, id_usuario, foto_url, fecha_registro } = props;

        if (!nombres) return ['nombres is required', undefined];
        if (!apellidos) return ['apellidos is required', undefined];
        if (!nombre_corto) return ['nombre_corto is required', undefined];
        if (!cedula) return ['cedula is required', undefined];
        if (!RH) return ['RH is required', undefined];
        if (!telefono) return ['telefono is required', undefined];
        if (!talla_camiseta) return ['talla_camiseta is required', undefined];

        if (!fecha_nacimiento) return ['Fecha de Nacimiento is required', undefined];

        if (!tipo) props.tipo = 'invitado';

        props.socio = false;
        props.id_telegram = null;
        props.edad = Edad.calcular(fecha_nacimiento);

        const { edad, id_telegram, socio } = props;


        return [undefined,
            new CreateJugadorDto(nombres, apellidos, nombre_corto, cedula, RH,
                telefono, talla_camiseta, fecha_nacimiento, estado, props.tipo,
                id_usuario ?? null, id_telegram, edad, socio, foto_url, fecha_registro)];
    }

}

