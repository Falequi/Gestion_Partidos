
import { CreateTipoPartidoDto, UpdateTipoPartidoDto } from '../dto';
import { TipoPartidoEntity } from '../entities/tipopartido.entity';



export abstract class TipoPartidoDatasource {

  
  //todo: paginación
  abstract getAll(): Promise<TipoPartidoEntity[]>;
  
  abstract findById(id: number): Promise<TipoPartidoEntity>;
  abstract create(createTipoPartidoDto: CreateTipoPartidoDto): Promise<TipoPartidoEntity>;
  abstract updateById(updateTipoPartidoDto: UpdateTipoPartidoDto): Promise<TipoPartidoEntity>;
  abstract deleteById(id: number): Promise<TipoPartidoEntity>;

}