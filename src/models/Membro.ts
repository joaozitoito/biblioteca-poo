import { Pessoa } from "./Pessoa";
import { v4 as uuidv4 } from "uuid";

export class Membro extends Pessoa {
  private _id: string;

  constructor(nome: string, matricula: string, endereco: string, telefone: string, id?: string) {
    super(nome, matricula, endereco, telefone);
    this._id = id ?? uuidv4();
  }

  get id() { return this._id; }

  toJSON() {
    return { id: this._id, ...super.toJSON() };
  }

  static fromJSON(o: any): Membro {
    return new Membro(o.nome, o.matricula, o.endereco, o.telefone, o.id);
  }
}
