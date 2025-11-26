import { Livro } from "../models/Livro";
import { FileManager } from "../utils/fileManager";

export async function listBooks(): Promise<Livro[]> {
  const raw = await FileManager.loadBooks();
  return raw.map((r: any) => Livro.fromJSON(r));
}

export async function addBook(titulo: string, autor: string, isbn: string, ano: number): Promise<Livro> {
  const book = new Livro(titulo, autor, isbn, ano);
  const raw = await FileManager.loadBooks();
  raw.push(book.toJSON());
  await FileManager.saveBooks(raw);
  return book;
}

export async function updateBook(id: string, attrs: Partial<{ titulo:string; autor:string; isbn:string; ano:number; disponivel:boolean }>): Promise<Livro | null> {
  const raw = await FileManager.loadBooks();
  const idx = raw.findIndex((r:any) => r.id === id);
  if (idx === -1) return null;
  raw[idx] = { ...raw[idx], ...attrs };
  await FileManager.saveBooks(raw);
  return Livro.fromJSON(raw[idx]);
}

export async function removeBook(id: string): Promise<boolean> {
  const raw = await FileManager.loadBooks();
  const newArr = raw.filter((r:any) => r.id !== id);
  if (newArr.length === raw.length) return false;
  await FileManager.saveBooks(newArr);
  return true;
}
