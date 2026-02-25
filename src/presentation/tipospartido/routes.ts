import { Router } from "express";
import { TipoPartidoDatasourceImpl, TipoPartidoRepositoryImpl } from "../../infrastructure";
import { TipoPartidosController } from "./tipopartidos.controller";



export class TipoPartidosRoutes{

    static get routes(): Router {

        const router = Router();
    
        const datasource = new TipoPartidoDatasourceImpl();
        const tipoPartidoRepository = new TipoPartidoRepositoryImpl( datasource );
        const tipoPartidosController = new TipoPartidosController(tipoPartidoRepository);
    
        router.get('/', tipoPartidosController.getTipoPartidos );
        router.get('/:id', tipoPartidosController.getTipoPartidoById );
        
        router.post('/', tipoPartidosController.createTipoPartido );
        router.put('/:id', tipoPartidosController.updateTipoPartido );
        router.delete('/:id', tipoPartidosController.deleteTipoPartido );
    
    
        return router;
      }


}