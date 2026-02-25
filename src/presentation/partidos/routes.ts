import { Router } from "express";
import { PartidoDatasourceImpl } from "../../infrastructure/datasource/partido.datasource.impl";
import { PartidoRepositoryImpl } from "../../infrastructure/repositories/partidos.repository.impl";
import { PartidoJugadoresDatasourceImpl } from "../../infrastructure/datasource/partidojugadores.datasource.impl";
import { PartidoJugadoresRepositoryImp } from "../../infrastructure/repositories/partidojugadores.repository.imp";
import { PartidosController } from "./partidos.controller";



export class PartidosRoutes{

    static get routes(): Router {

        const router = Router();
    
        const datasource = new PartidoDatasourceImpl();
        const partidoRepository = new PartidoRepositoryImpl( datasource );
        
        const partidoJugadoresDatasource = new PartidoJugadoresDatasourceImpl();
        const partidoJugadoresRepository = new PartidoJugadoresRepositoryImp(partidoJugadoresDatasource);
        
        const partidosController = new PartidosController(partidoRepository, partidoJugadoresRepository);
    
        router.get('/', partidosController.getPartidos );
        router.get('/:id', partidosController.getPartidoById );
        
        router.post('/', partidosController.createPartido );
        router.put('/:id', partidosController.updatePartido );
        router.delete('/:id', partidosController.deletePartido );
        
        // Convocatoria endpoints
        router.post('/:id_partido/convocatoria/open', partidosController.openConvocatoria);
        router.post('/:id_partido/convocatoria/close', partidosController.closeConvocatoria);
    
    
        return router;
      }


}