import { prisma } from "../../data/postgres";
//import * as bcryptjs from "bcryptjs";
import { UsuarioDatasource, UsuarioEntity } from "../../domain";
import {
  LoginUserDto,
  RegisterUserDto,
  UpdateUsuarioDto,
} from "../../domain/dto";
import { bcrypAdapter } from "../../config";

export class UsuarioDatasourceImpl implements UsuarioDatasource {
  async register(dto: RegisterUserDto): Promise<UsuarioEntity> {
    // Verificar si el email ya existe
    const existingUser = await prisma.usuario.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) throw "Email already registered";

    // Hash password
    const hashedPassword = bcrypAdapter.hash(dto.password);

    // Crear usuario
    const usuario = await prisma.usuario.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        roles: ["jugador"],
      },
    });

    const { password, ...rest } = UsuarioEntity.fromObject(usuario);

    return rest as UsuarioEntity;
  }

  async login(dto: LoginUserDto): Promise<UsuarioEntity> {
    // Buscar usuario por email
    const usuario = await prisma.usuario.findUnique({
      where: { email: dto.email },
      include: { jugadores: true },
    });

    if (!usuario) throw "Email or password incorrect";

    // Verificar password
    const isPasswordValid = bcrypAdapter.compare(
      dto.password,
      usuario.password,
    );
    if (!isPasswordValid) throw "Email or password incorrect";

    const { password, ...rest } = UsuarioEntity.fromObject(usuario);
    
    return rest as UsuarioEntity;
  }

  async findById(id: number): Promise<UsuarioEntity> {

    const usuario = await prisma.usuario.findUnique({
      where: { id },
      include: { jugadores: true },
    });
    
    if (!usuario) throw "Usuario no encontrado";

    const { password, ...rest } = UsuarioEntity.fromObject(usuario);

    return rest as UsuarioEntity;
  }

  async findAll(): Promise<UsuarioEntity[]> {
    const usuarios = await prisma.usuario.findMany({
      include: { jugadores: true },
    });

    return usuarios.map((usuario) => {
      const { password, ...rest } = UsuarioEntity.fromObject(usuario);
      return rest as UsuarioEntity;
    });
  }

  async updateUsuarioById(
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<UsuarioEntity> {

    await this.findById(updateUsuarioDto.id);

    const updatedUsuario = await prisma.usuario.update({
      where: { id: updateUsuarioDto.id },
      data: updateUsuarioDto.values,
    });

    const { password, ...rest } = UsuarioEntity.fromObject(updatedUsuario);

    return rest as UsuarioEntity;
  }
}
