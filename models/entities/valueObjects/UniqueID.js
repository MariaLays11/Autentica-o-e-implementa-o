import { v4 as uuid, validate as validateUUID } from "uuid";

export default class UniqueId {
  constructor(value) {
    if (!value) {
      this.value = uuid(); // gera um novo
      return;
    }

    if (!validateUUID(value)) {
      throw new Error("ID inválido");
    }

    this.value = value;
  }

  toString() {
    return this.value;
  }
}
