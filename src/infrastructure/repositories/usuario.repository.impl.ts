import { UsuarioDatasource } from '../../domain/datasource/usuario.datasource';
import { UsuarioEntity } from '../../domain/entities/usuario.entity';
import { UsuarioRepository } from '../../domain/repositories/usuario.repository';
import { RegisterUserDto } from '../../domain/dto/usuario/register-user-dto';
import { LoginUserDto } from '../../domain/dto/usuario/login-user-dto';
import { UpdateUsuarioDto } from '../../domain/dto';

export class UsuarioRepositoryImpl implements UsuarioRepository {
    constructor(private readonly datasource: UsuarioDatasource) { }
    
    async register(dto: RegisterUserDto): Promise<UsuarioEntity> {
        return this.datasource.register(dto);
    }

    async login(dto: LoginUserDto): Promise<UsuarioEntity> {
        return this.datasource.login(dto);
    }

    async findById(id: number): Promise<UsuarioEntity> {
        return this.datasource.findById(id);
    }

    async findAll(): Promise<UsuarioEntity[]> {
        return this.datasource.findAll();
    }

    updateUsuarioById(updateUsuarioDto: UpdateUsuarioDto): Promise<UsuarioEntity> {
        return this.datasource.updateUsuarioById(updateUsuarioDto);
    }

}
