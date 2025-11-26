import { promises as fs } from "fs";
import { join } from "path";

const DATA_DIR = "data";

async function ensureDataDir() {
  try { await fs.mkdir(DATA_DIR); } catch {}
}

async function readJson(filename: string): Promise<any[]> {
  await ensureDataDir();
  const path = join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(path, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeJson(filename: string, data: any[]) {
  await ensureDataDir();
  const path = join(DATA_DIR, filename);
  await fs.writeFile(path, JSON.stringify(data, null, 2), "utf8");
}

export const FileManager = {
  loadBooks: () => readJson("books.json"),
  saveBooks: (d: any[]) => writeJson("books.json", d),

  loadMembers: () => readJson("members.json"),
  saveMembers: (d: any[]) => writeJson("members.json", d),

  loadLoans: () => readJson("loans.json"),
  saveLoans: (d: any[]) => writeJson("loans.json", d)
};
