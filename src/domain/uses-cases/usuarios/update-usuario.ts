import { UsuarioRepository } from '../../repositories/usuario.repository';
import { UsuarioEntity } from '../../entities/usuario.entity';
import { UpdateUsuarioDto } from '../../dto';

export interface UpdateUsuarioUseCase{
    execute ( dto: UpdateUsuarioDto): Promise<UsuarioEntity>
}

export class UpdateUsuario implements UpdateUsuarioUseCase{
    constructor(private readonly repository: UsuarioRepository) {}

    execute(dto: UpdateUsuarioDto): Promise<UsuarioEntity> {
        return this.repository.updateUsuarioById(dto);
    }
}
