import { prisma } from '../../data/postgres';
import { PartidoDatasource, PartidoEntity } from '../../domain';
import { CreatePartidoDto, UpdatePartidoDto } from '../../domain/dto';


export class PartidoDatasourceImpl implements PartidoDatasource {

  async create(createPartidoDto: CreatePartidoDto): Promise<PartidoEntity> {

    // validar que el tipo de partido si exista

    const partido = await prisma.partido.create({
      data: createPartidoDto!
    });

    return PartidoEntity.fromObject(partido);
  }

  async getAll(): Promise<PartidoEntity[]> {

    const partidos = await prisma.partido.findMany();

    return partidos.map(jugador => PartidoEntity.fromObject(jugador));
  }

  async findById(id: number): Promise<PartidoEntity> {

    const partido = await prisma.partido.findFirst({
      where: { id }
    });

    if (!partido) throw `Partido with id ${id} not found`;

    return PartidoEntity.fromObject(partido);
  }

  async updateById(updatePartidoDto: UpdatePartidoDto): Promise<PartidoEntity> {

    await this.findById(updatePartidoDto.id);

    const updatedPartido = await prisma.partido.update({
      where: { id: updatePartidoDto.id },
      data: updatePartidoDto!.values
    });

    return PartidoEntity!.fromObject(updatedPartido);
  }

  async deleteById(id: number): Promise<PartidoEntity> {

    await this.findById(id);

    const deletedPartido = await prisma.partido.delete({
      where: { id }
    });

    return PartidoEntity.fromObject(deletedPartido);
  }

  async openConvocatoria(id_partido: number, limite_pago?: string): Promise<{ mensaje: string }> {
    
    await this.findById(id_partido);

    await prisma.partido.update({
      where: { id: id_partido },
      data: { convocatoria_abierta: true, limite_pago, estado_convocatoria: 'open' }
    });

    return { mensaje: 'Convocatoria abierta' };
  }

  async closeConvocatoria(id_partido: number, estado_convocatoria: string = 'closed'): Promise<{ mensaje: string }> {
    await this.findById(id_partido);

    await prisma.partido.update({
      where: { id: id_partido },
      data: { convocatoria_abierta: false, estado_convocatoria }
    });

    return { mensaje: 'Convocatoria cerrada' };
  }

}

