
import { CreatePartidoDto, UpdatePartidoDto } from '../dto';
import { PartidoEntity } from '../entities/partido.entity';



export abstract class PartidoDatasource {

  
  //todo: paginación
  abstract getAll(): Promise<PartidoEntity[]>;
  
  abstract findById(id: number): Promise<PartidoEntity>;
  abstract create(createPartidoDto: CreatePartidoDto): Promise<PartidoEntity>;
  abstract updateById(updatePartidoDto: UpdatePartidoDto): Promise<PartidoEntity>;
  abstract deleteById(id: number): Promise<PartidoEntity>;

  // Convocatoria
  abstract openConvocatoria(id_partido: number, limite_pago?: string): Promise<{ mensaje: string }>;
  abstract closeConvocatoria(id_partido: number, estado_convocatoria?: string): Promise<{ mensaje: string }>;

}