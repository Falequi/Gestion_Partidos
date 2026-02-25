import { Request, Response } from 'express';
import { CreateTipoPartido, DeleteTipoPartido, GetTipoPartido, GetTipoPartidos, TipoPartidoRepository, UpdateTipoPartido } from '../../domain';
import { CreateTipoPartidoDto, UpdateTipoPartidoDto } from '../../domain/dto';


export class TipoPartidosController {

  //* DI
  constructor(
    private readonly tipoPartidoRepository: TipoPartidoRepository,
  ) { }


  public getTipoPartidos = (req: Request, res: Response) => {

    new GetTipoPartidos(this.tipoPartidoRepository)
      .execute()
      .then(tipoPartidos => res.json(tipoPartidos))
      .catch(error => res.status(400).json({ error }));

  };

  public getTipoPartidoById =  (req: Request, res: Response) => {

    const id = +req.params.id;
    new GetTipoPartido( this.tipoPartidoRepository )
      .execute( id )
      .then( todo => res.json( todo ) )
      .catch( error => res.status( 400 ).json( { error } ) );

  };

  public createTipoPartido =  (req: Request, res: Response) => {

    const [error, createTipoPartidoDto] = CreateTipoPartidoDto.create(req.body);
    if (error) return res.status(400).json({ error });

      new CreateTipoPartido( this.tipoPartidoRepository )
        .execute( createTipoPartidoDto! )
        .then( jugador => res.json( jugador ) )
        .catch( error => res.status( 400 ).json( { error } ) );
  };

  public updateTipoPartido =  (req: Request, res: Response) => {

    const id = +req.params.id;
    const [error, updateTipoPartidoDto] = UpdateTipoPartidoDto.create({ ...req.body,id});

    if(error) return res.status(400).json({error}); 

      new UpdateTipoPartido( this.tipoPartidoRepository )
        .execute( updateTipoPartidoDto! )
        .then( todo => res.json( todo ) )
        .catch( error => res.status( 400 ).json( { error } ) );

  };


  public deleteTipoPartido =  (req: Request, res: Response) => {
    const id = +req.params.id;

    new DeleteTipoPartido( this.tipoPartidoRepository )
        .execute( id )
        .then( todo => res.json( todo ) )
        .catch( error => res.status( 400 ).json( { error } ) );

  };

} 