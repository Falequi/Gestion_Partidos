import { UsuarioEntity } from '../entities/usuario.entity';
import { RegisterUserDto } from '../dto/usuario/register-user-dto';
import { LoginUserDto } from '../dto/usuario/login-user-dto';
import { UpdateUsuarioDto } from '../dto';

export abstract class UsuarioDatasource {
    abstract register(dto: RegisterUserDto): Promise<UsuarioEntity>;
    abstract login(dto: LoginUserDto): Promise<UsuarioEntity>;
    abstract findById(id: number): Promise<UsuarioEntity>;
    abstract findAll(): Promise<UsuarioEntity[]>;
    abstract updateUsuarioById(updateUsuarioDto: UpdateUsuarioDto): Promise<UsuarioEntity>;
}
