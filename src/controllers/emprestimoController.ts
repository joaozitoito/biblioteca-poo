import { Emprestimo } from "../models/Emprestimo";
import { FileManager } from "../utils/fileManager";

export async function listLoans(activeOnly = false): Promise<Emprestimo[]> {
  const raw = await FileManager.loadLoans();
  const loans = raw.map((r:any) => Emprestimo.fromJSON(r));
  return activeOnly ? loans.filter(l => l.isAtivo()) : loans;
}

export async function loanBook(livroId: string, membroId: string, dataPrevista?: string): Promise<Emprestimo> {
  const booksRaw = await FileManager.loadBooks();
  const bookIdx = booksRaw.findIndex((b:any) => b.id === livroId);
  if (bookIdx === -1) throw new Error("Livro não encontrado");
  if (!booksRaw[bookIdx].disponivel) throw new Error("Livro indisponível");

  booksRaw[bookIdx].disponivel = false;
  await FileManager.saveBooks(booksRaw);

  const e = new Emprestimo(livroId, membroId, dataPrevista);
  const loansRaw = await FileManager.loadLoans();
  loansRaw.push(e.toJSON());
  await FileManager.saveLoans(loansRaw);
  return e;
}

export async function returnBook(emprestimoId: string): Promise<Emprestimo> {
  const loansRaw = await FileManager.loadLoans();
  const idx = loansRaw.findIndex((l:any) => l.id === emprestimoId);
  if (idx === -1) throw new Error("Empréstimo não encontrado");

  const loan = Emprestimo.fromJSON(loansRaw[idx]);
  if (!loan.isAtivo()) throw new Error("Empréstimo já devolvido");
  loan.devolver();
  loansRaw[idx] = loan.toJSON();
  await FileManager.saveLoans(loansRaw);

  const booksRaw = await FileManager.loadBooks();
  const bookIdx = booksRaw.findIndex((b:any) => b.id === loan.livroId);
  if (bookIdx !== -1) {
    booksRaw[bookIdx].disponivel = true;
    await FileManager.saveBooks(booksRaw);
  }

  return loan;
}
