import bcrypt from "bcrypt";

export default class Password {
  constructor(rawPassword) {
    if (!this.validate(rawPassword)) {
      throw new Error("Senha inválida: mínimo 6 caracteres");
    }

    const salt = bcrypt.genSaltSync(10);
    this.hashed = bcrypt.hashSync(rawPassword, salt);
  }

  validate(password) {
    return typeof password === "string" && password.length >= 6;
  }

  comparePassword(plainText) {
    return bcrypt.compareSync(plainText, this.hashed);
  }

  toString() {
    return this.hashed;
  }
}
