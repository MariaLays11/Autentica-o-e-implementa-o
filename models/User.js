import Email from "./Email.js";
import Password from "./Password.js";
import UniqueId from "./UniqueId.js";

export default class User {
  constructor({ id, name, email, password, createdAt, deletedAt }) {
    this.id = new UniqueId(id);

    if (!name || name.trim().length === 0) {
      throw new Error("Nome inválido");
    }
    this.name = name;

    this.email = new Email(email);

    this.password = password instanceof Password
      ? password
      : new Password(password);

    this.createdAt = createdAt ?? new Date();
    this.deletedAt = deletedAt ?? null;
  }

  update(data) {
    if (data.name && data.name.trim().length === 0) {
      throw new Error("Nome inválido");
    }

    if (data.name) this.name = data.name;
    if (data.email) this.email = new Email(data.email);
    if (data.password) this.password = new Password(data.password);
  }

  delete() {
    this.deletedAt = new Date();
  }

  restore() {
    this.deletedAt = null;
  }

  comparePassword(plainText) {
    return this.password.comparePassword(plainText);
  }

  toJSON() {
    return {
      id: this.id.toString(),
      name: this.name,
      email: this.email.toString(),
      password: this.password.toString(),
      createdAt: this.createdAt,
      deletedAt: this.deletedAt,
    };
  }
}
