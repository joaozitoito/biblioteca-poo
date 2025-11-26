export class Pessoa {
  protected _nome: string;
  protected _matricula: string;
  protected _endereco: string;
  protected _telefone: string;

  constructor(nome: string, matricula: string, endereco: string, telefone: string) {
    this._nome = nome;
    this._matricula = matricula;
    this._endereco = endereco;
    this._telefone = telefone;
  }

  get nome() { return this._nome; }
  get matricula() { return this._matricula; }
  get endereco() { return this._endereco; }
  set endereco(v: string) { this._endereco = v; }
  get telefone() { return this._telefone; }
  set telefone(v: string) { this._telefone = v; }

  toJSON() {
    return {
      nome: this._nome,
      matricula: this._matricula,
      endereco: this._endereco,
      telefone: this._telefone
    };
  }
}
