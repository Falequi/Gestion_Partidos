import { UsuarioRepository } from '../../repositories/usuario.repository';
import { UsuarioEntity } from '../../entities/usuario.entity';

export class GetUsuarios {
    constructor(private readonly repository: UsuarioRepository) {}

    execute(): Promise<UsuarioEntity[]> {
        return this.repository.findAll();
    }
}
