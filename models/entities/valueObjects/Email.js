export default class Email {
  constructor(value) {
    if (!this.validate(value)) {
      throw new Error("Email inválido");
    }
    this.value = value;
  }

  validate(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  toString() {
    return this.value;
  }
}

