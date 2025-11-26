import { v4 as uuidv4 } from "uuid";

export class Emprestimo {
  private _id: string;
  private _livroId: string;
  private _membroId: string;
  private _dataEmprestimo: string;
  private _dataPrevistaDevolucao?: string;
  private _dataDevolucaoReal?: string;

  constructor(livroId: string, membroId: string, dataPrevistaDevolucao?: string, id?: string, dataEmprestimo?: string, dataDevolucaoReal?: string) {
    this._id = id ?? uuidv4();
    this._livroId = livroId;
    this._membroId = membroId;
    this._dataEmprestimo = dataEmprestimo ?? new Date().toISOString();
    this._dataPrevistaDevolucao = dataPrevistaDevolucao;
    this._dataDevolucaoReal = dataDevolucaoReal;
  }

  get id() { return this._id; }
  get livroId() { return this._livroId; }
  get membroId() { return this._membroId; }
  get dataEmprestimo() { return this._dataEmprestimo; }
  get dataPrevistaDevolucao() { return this._dataPrevistaDevolucao; }
  get dataDevolucaoReal() { return this._dataDevolucaoReal; }

  devolver() {
    this._dataDevolucaoReal = new Date().toISOString();
  }

  isAtivo(): boolean {
    return !this._dataDevolucaoReal;
  }

  toJSON() {
    return {
      id: this._id,
      livroId: this._livroId,
      membroId: this._membroId,
      dataEmprestimo: this._dataEmprestimo,
      dataPrevistaDevolucao: this._dataPrevistaDevolucao,
      dataDevolucaoReal: this._dataDevolucaoReal
    };
  }

  static fromJSON(o: any): Emprestimo {
    return new Emprestimo(o.livroId, o.membroId, o.dataPrevistaDevolucao, o.id, o.dataEmprestimo, o.dataDevolucaoReal);
  }
}
