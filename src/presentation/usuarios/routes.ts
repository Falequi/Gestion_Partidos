import { Router } from 'express';
import { UsuarioDatasourceImpl } from '../../infrastructure/datasource/usuario.datasource.impl';
import { UsuarioRepositoryImpl } from '../../infrastructure/repositories/usuario.repository.impl';
import { UsuariosController } from './controller.usuarios';

export class UsuariosRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new UsuarioDatasourceImpl();
        const usuarioRepository = new UsuarioRepositoryImpl(datasource);
        const usuariosController = new UsuariosController(usuarioRepository);

        router.post('/register', usuariosController.register);
        router.post('/login', usuariosController.login);   
        router.get('/users', usuariosController.getUsuarios);
        router.get('/users/:id', usuariosController.getUsuarioById);
        router.put('/:id/users', usuariosController.updateUsuario);

        return router;
    }
}
