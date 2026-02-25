import { TipoPartidoEntity } from "../../entities/tipopartido.entity";
import { TipoPartidoRepository } from "../../repositories/tipopartido.repository";

export interface GetTipoPartidosUseCase {
    execute(): Promise<TipoPartidoEntity[]>
}

export class GetTipoPartidos implements GetTipoPartidosUseCase {

    constructor(
        private readonly repository: TipoPartidoRepository,
    ) { }

    execute(): Promise<TipoPartidoEntity[]> {
        return this.repository.getAll();
    }

}