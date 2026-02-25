import { Router } from "express";

import { JugadoresRoutes } from "./jugadores/routes";
import { PosicionesRoutes } from "./posiciones/routes";
import { PartidosRoutes } from "./partidos/routes";
import { PartidoJugadoresRoutes } from "./partidojugadores/routes";
import { TipoPartidosRoutes } from "./tipospartido/routes";
import { UsuariosRoutes } from "./usuarios/routes";




export class AppRoutes {
    static get routes(): Router{
        const router = Router();

        router.use('/auth', UsuariosRoutes.routes);
        router.use('/jugadores', JugadoresRoutes.routes );
        router.use('/posiciones', PosicionesRoutes.routes );
        router.use('/partidos', PartidosRoutes.routes );
        router.use('/partido_jugadores', PartidoJugadoresRoutes.routes );
        router.use('/tipo_partido', TipoPartidosRoutes.routes );
        
        return router;
    }
}