import { TipoPartidoEntity } from "../../entities/tipopartido.entity";
import { TipoPartidoRepository } from "../../repositories/tipopartido.repository";

export interface GetTipoPartidoUseCase{
    execute ( id: number ): Promise<TipoPartidoEntity>
}

export class GetTipoPartido implements GetTipoPartidoUseCase{

    constructor(
        private readonly repository: TipoPartidoRepository,
    ){}

    execute( id:number ): Promise<TipoPartidoEntity> {
        return this.repository.findById(id);
    }

}