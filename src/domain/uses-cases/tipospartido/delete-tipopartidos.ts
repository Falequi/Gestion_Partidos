import { TipoPartidoEntity } from "../../entities/tipopartido.entity";
import { TipoPartidoRepository } from "../../repositories/tipopartido.repository";

export interface DeleteTipoPartidoUseCase{
    execute ( id: number ): Promise<TipoPartidoEntity>
}

export class DeleteTipoPartido implements DeleteTipoPartidoUseCase{

    constructor(
        private readonly repository: TipoPartidoRepository,
    ){}

    execute( id: number ): Promise<TipoPartidoEntity> {
        return this.repository.deleteById(id);
    }

}