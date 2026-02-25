import { LoginUserDto } from '../../dto/usuario/login-user-dto';
import { UsuarioEntity } from '../../entities/usuario.entity';
import { UsuarioRepository } from '../../repositories/usuario.repository';

export interface LoginUsuarioUseCase {
    execute(dto: LoginUserDto): Promise<UsuarioEntity>;
}

export class LoginUsuario implements LoginUsuarioUseCase {
    constructor(private readonly repository: UsuarioRepository) { }

    execute(dto: LoginUserDto): Promise<UsuarioEntity> {
        return this.repository.login(dto);
    }
}
