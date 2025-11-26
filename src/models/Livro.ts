import { v4 as uuidv4 } from "uuid";

export class Livro {
  private _id: string;
  private _titulo: string;
  private _autor: string;
  private _isbn: string;
  private _ano: number;
  private _disponivel: boolean;

  constructor(titulo: string, autor: string, isbn: string, ano: number, id?: string, disponivel = true) {
    this._id = id ?? uuidv4();
    this._titulo = titulo;
    this._autor = autor;
    this._isbn = isbn;
    this._ano = ano;
    this._disponivel = disponivel;
  }

  get id() { return this._id; }
  get titulo() { return this._titulo; }
  set titulo(v: string) { this._titulo = v; }
  get autor() { return this._autor; }
  set autor(v: string) { this._autor = v; }
  get isbn() { return this._isbn; }
  set isbn(v: string) { this._isbn = v; }
  get ano() { return this._ano; }
  set ano(v: number) { this._ano = v; }
  get disponivel() { return this._disponivel; }
  set disponivel(v: boolean) { this._disponivel = v; }

  toJSON() {
    return {
      id: this._id,
      titulo: this._titulo,
      autor: this._autor,
      isbn: this._isbn,
      ano: this._ano,
      disponivel: this._disponivel
    };
  }

  static fromJSON(o: any): Livro {
    return new Livro(o.titulo, o.autor, o.isbn, o.ano, o.id, o.disponivel);
  }
}
