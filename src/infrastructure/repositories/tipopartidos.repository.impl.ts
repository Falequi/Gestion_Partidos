import { TipoPartidoDatasource, TipoPartidoEntity } from "../../domain";
import { CreateTipoPartidoDto, UpdateTipoPartidoDto } from "../../domain/dto";


export class TipoPartidoRepositoryImpl implements TipoPartidoRepositoryImpl {

    constructor(
        private readonly datasource: TipoPartidoDatasource,
      ) { }

    create(createTipoPartidoDto: CreateTipoPartidoDto): Promise<TipoPartidoEntity> {
        return this.datasource.create(createTipoPartidoDto);
    }
    getAll(): Promise<TipoPartidoEntity[]> {
        return this.datasource.getAll();
    }
    findById(id: number): Promise<TipoPartidoEntity> {
        return this.datasource.findById( id );
    }
    updateById(updateTipoPartidoDto: UpdateTipoPartidoDto): Promise<TipoPartidoEntity> {
        return this.datasource.updateById( updateTipoPartidoDto);
    }
    deleteById(id: number): Promise<TipoPartidoEntity> {
        return this.datasource.deleteById( id );
    }
    
}


