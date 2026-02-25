import { regularExps } from "../../../config";

export class RegisterUserDto {
  private constructor(
    public readonly email: string,
    public readonly password: string,
    public readonly confirmar_password: string,
  ) {}

  static create(object: { [key: string]: any }): [string?, RegisterUserDto?] {
    const { email, password, confirmar_password } = object;

    if (!email) return ["Email is required"];
    if (!password) return ["Password is required"];
    if (!confirmar_password) return ["Confirm password is required"];
    if (password !== confirmar_password) return ["Passwords do not match"];
    if (password.length < 6) return ["Password must be at least 6 characters"];
    if (!regularExps.email.test(email)) return ["Email is not valid"];

    return [
      undefined,
      new RegisterUserDto(email, password, confirmar_password),
    ];
  }
}
