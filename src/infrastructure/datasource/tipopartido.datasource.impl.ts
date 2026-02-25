import { prisma } from '../../data/postgres';
import { TipoPartidoDatasource, TipoPartidoEntity } from '../../domain';
import { CreateTipoPartidoDto, UpdateTipoPartidoDto } from '../../domain/dto';


export class TipoPartidoDatasourceImpl implements TipoPartidoDatasource {

  async create(createTipoPartidoDto: CreateTipoPartidoDto): Promise<TipoPartidoEntity> {

    // validar que el tipo de partido si exista

    const tipoPartido = await prisma.tipo_Partido.create({
      data: createTipoPartidoDto!
    });

    return TipoPartidoEntity.fromObject(tipoPartido);
  }

  async getAll(): Promise<TipoPartidoEntity[]> {

    const tipoPartidos = await prisma.tipo_Partido.findMany();

    return tipoPartidos.map(tipoPartido => TipoPartidoEntity.fromObject(tipoPartido));
  }

  async findById(id: number): Promise<TipoPartidoEntity> {

    const tipoPartido = await prisma.tipo_Partido.findFirst({
      where: { id }
    });

    if (!tipoPartido) throw `TipoPartido with id ${id} not found`;

    return TipoPartidoEntity.fromObject(tipoPartido);
  }

  async updateById(updateTipoPartidoDto   : UpdateTipoPartidoDto): Promise<TipoPartidoEntity> {

    await this.findById(updateTipoPartidoDto.id);

    const updatedTipoPartido = await prisma.tipo_Partido.update({
      where: { id: updateTipoPartidoDto.id },
      data: updateTipoPartidoDto!.values
    });

    return TipoPartidoEntity.fromObject(updatedTipoPartido);
  }

  async deleteById(id: number): Promise<TipoPartidoEntity> {

    await this.findById(id);

    const deletedTipoPartido = await prisma.tipo_Partido.delete({
      where: { id }
    });

    return TipoPartidoEntity.fromObject(deletedTipoPartido);
  }

}

