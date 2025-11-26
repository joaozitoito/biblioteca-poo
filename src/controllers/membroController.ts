import { Membro } from "../models/Membro";
import { FileManager } from "../utils/fileManager";

export async function listMembers(): Promise<Membro[]> {
  const raw = await FileManager.loadMembers();
  return raw.map((r:any) => Membro.fromJSON(r));
}

export async function addMember(nome: string, matricula: string, endereco: string, telefone: string): Promise<Membro> {
  const m = new Membro(nome, matricula, endereco, telefone);
  const raw = await FileManager.loadMembers();
  raw.push(m.toJSON());
  await FileManager.saveMembers(raw);
  return m;
}

export async function updateMember(id: string, attrs: Partial<{ nome:string; matricula:string; endereco:string; telefone:string }>): Promise<Membro | null> {
  const raw = await FileManager.loadMembers();
  const idx = raw.findIndex((r:any) => r.id === id);
  if (idx === -1) return null;
  raw[idx] = { ...raw[idx], ...attrs };
  await FileManager.saveMembers(raw);
  return Membro.fromJSON(raw[idx]);
}

export async function removeMember(id: string): Promise<boolean> {
  const raw = await FileManager.loadMembers();
  const newArr = raw.filter((r:any) => r.id !== id);
  if (newArr.length === raw.length) return false;
  await FileManager.saveMembers(newArr);
  return true;
}
