import { CreateTipoPartidoDto } from "../../dto";
import { TipoPartidoEntity } from "../../entities/tipopartido.entity";
import { TipoPartidoRepository } from "../../repositories/tipopartido.repository";

export interface CreateTipoPartidoUseCase{
    execute ( dto: CreateTipoPartidoDto): Promise<TipoPartidoEntity>
}

export class CreateTipoPartido implements CreateTipoPartidoUseCase{

    constructor(
        private readonly repository: TipoPartidoRepository,
    ){}

    execute(dto: CreateTipoPartidoDto): Promise<TipoPartidoEntity> {
        return this.repository.create(dto);
    }

}