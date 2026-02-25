import { UpdateTipoPartidoDto } from "../../dto";
import { TipoPartidoEntity } from "../../entities/tipopartido.entity";
import { TipoPartidoRepository } from "../../repositories/tipopartido.repository";

export interface UpdateTipoPartidoUseCase{
    execute ( dto: UpdateTipoPartidoDto): Promise<TipoPartidoEntity>
}

export class UpdateTipoPartido implements UpdateTipoPartidoUseCase{

    constructor(
        private readonly repository: TipoPartidoRepository,
    ){}

    execute(dto: UpdateTipoPartidoDto): Promise<TipoPartidoEntity> {
        return this.repository.updateById(dto);
    }

}