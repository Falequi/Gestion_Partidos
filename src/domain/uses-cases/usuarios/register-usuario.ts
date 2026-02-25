import { RegisterUserDto } from '../../dto/usuario/register-user-dto';
import { UsuarioEntity } from '../../entities/usuario.entity';
import { UsuarioRepository } from '../../repositories/usuario.repository';

export interface RegisterUsuarioUseCase {
    execute(dto: RegisterUserDto): Promise<UsuarioEntity>;
}

export class RegisterUsuario implements RegisterUsuarioUseCase {
    constructor(private readonly repository: UsuarioRepository) { }

    execute(dto: RegisterUserDto): Promise<UsuarioEntity> {
        return this.repository.register(dto);
    }
}
