import inquirer from "inquirer";
import * as emprestimoCtrl from "../controllers/emprestimoController";
import * as livroCtrl from "../controllers/livroController";
import * as membroCtrl from "../controllers/membroController";
import { format } from "date-fns";

export async function emprestimoMenu() {
  const { op } = await inquirer.prompt({
    name: "op",
    type: "list",
    message: "Empréstimos - escolha",
    choices: [
      { name: "Listar empréstimos ativos", value: "list_active" },
      { name: "Listar histórico (todos)", value: "list_all" },
      { name: "Realizar empréstimo", value: "loan" },
      { name: "Registrar devolução", value: "return" },
      { name: "Voltar", value: "back" }
    ]
  });

  if (op === "list_active" || op === "list_all") {
    const loans = await emprestimoCtrl.listLoans(op === "list_active");
    console.table(loans.map(l => l.toJSON()));
  } else if (op === "loan") {
    const books = await livroCtrl.listBooks();
    const members = await membroCtrl.listMembers();
    if (books.length === 0 || members.length === 0) { console.log("Precisa de livros e membros cadastrados."); return; }
    const { bookId, memberId, prazo } = await inquirer.prompt([
      { name: "bookId", type: "list", message: "Escolha o livro", choices: books.filter(b => b.disponivel).map(b => ({ name: `${b.titulo}`, value: b.id })) },
      { name: "memberId", type: "list", message: "Escolha o membro", choices: members.map(m => ({ name: `${m.nome}`, value: m.id })) },
      { name: "prazo", message: "Data prevista de devolução (YYYY-MM-DD) (enter para pular):", default: "" }
    ]);
    try {
      const loan = await emprestimoCtrl.loanBook(bookId, memberId, prazo || undefined);
      console.log("Empréstimo realizado:", loan.toJSON());
    } catch (err: any) {
      console.error("Erro:", err.message);
    }
  } else if (op === "return") {
    const loans = await emprestimoCtrl.listLoans(true);
    if (loans.length === 0) { console.log("Nenhum empréstimo ativo."); return; }
    const { id } = await inquirer.prompt({
      name: "id",
      type: "list",
      message: "Escolha o empréstimo para devolver",
      choices: loans.map(l => ({ name: `${l.id} - Livro:${l.livroId} Membro:${l.membroId}`, value: l.id }))
    });
    try {
      const ret = await emprestimoCtrl.returnBook(id);
      console.log("Devolvido:", ret.toJSON());
    } catch (err: any) {
      console.error("Erro:", err.message);
    }
  }
}
