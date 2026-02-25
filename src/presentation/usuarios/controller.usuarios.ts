import { Request, Response } from "express";
import {  UsuarioRepository,  RegisterUsuario,  LoginUsuario, GetUsuarios, UpdateUsuario, GetUsuario} from "../../domain";
import { RegisterUserDto, LoginUserDto, UpdateUsuarioDto,} from "../../domain/dto";



export class UsuariosController {
  constructor(private readonly usuarioRepository: UsuarioRepository) {}

  public register = (req: Request, res: Response) => {
    const [error, registerUserDto] = RegisterUserDto.create(req.body);

    if (error) return res.status(400).json({ error });

    new RegisterUsuario(this.usuarioRepository)
      .execute(registerUserDto!)
      .then(usuario => res.json(usuario))
      .catch((error) => res.status(400).json({ error }));
  };

  public login = (req: Request, res: Response) => {

    const [error, loginUserDto] = LoginUserDto.create(req.body);

    if (error) return res.status(400).json({ error });

    new LoginUsuario(this.usuarioRepository)
      .execute(loginUserDto!)
      .then(usuario => res.json(usuario))
      .catch((error) => res.status(401).json({ error }));
  };

  public getUsuarios = (req: Request, res: Response) => {

    new GetUsuarios(this.usuarioRepository)
      .execute()
      .then(usuarios => res.json(usuarios))
      .catch(error => res.status(400).json({ error }));
  };

  public getUsuarioById = (req: Request, res: Response) => {
    const id = +req.params.id;
    new GetUsuario(this.usuarioRepository)
    .execute(id)
    .then(usuario => res.json(usuario))
    .catch(error => res.status(400).json({ error }));
  };

  public updateUsuario = (req: Request, res: Response) => {
    const id = +req.params.id;
    const [error, updateUsuarioDto] = UpdateUsuarioDto.create({...req.body, id});
    
    if(error) return res.status(400).json({ error });

    new UpdateUsuario(this.usuarioRepository)
      .execute(updateUsuarioDto!)
      .then(usuario => res.json(usuario))
      .catch(error => res.status(400).json({ error }));
  }
}
