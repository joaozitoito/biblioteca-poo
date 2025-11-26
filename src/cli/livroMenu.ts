import inquirer from "inquirer";
import * as livroCtrl from "../controllers/livroController";

export async function livroMenu() {
  const { op } = await inquirer.prompt({
    name: "op",
    type: "list",
    message: "Livros - escolha",
    choices: [
      { name: "Listar livros", value: "list" },
      { name: "Adicionar livro", value: "add" },
      { name: "Atualizar livro", value: "update" },
      { name: "Remover livro", value: "remove" },
      { name: "Voltar", value: "back" }
    ]
  });

  if (op === "list") {
    const books = await livroCtrl.listBooks();
    console.table(books.map(b => b.toJSON()));
  } else if (op === "add") {
    const answers: any = await inquirer.prompt([
      { name: "titulo", message: "Título:" },
      { name: "autor", message: "Autor:" },
      { name: "isbn", message: "ISBN:" },
      { name: "ano", message: "Ano de publicação (ex: 2020):", validate: (v) => v && !isNaN(Number(v)) ? true : "Digite um ano válido" }
    ]);
    const book = await livroCtrl.addBook(answers.titulo, answers.autor, answers.isbn, Number(answers.ano));
    console.log("Livro adicionado:", book.toJSON());
  } else if (op === "update") {
    const books = await livroCtrl.listBooks();
    if (books.length === 0) { console.log("Nenhum livro cadastrado."); return; }
    const { id } = await inquirer.prompt({
      name: "id",
      type: "list",
      message: "Escolha o livro",
      choices: books.map(b => ({ name: `${b.titulo} (${b.id})`, value: b.id }))
    });
    const answers: any = await inquirer.prompt([
      { name: "titulo", message: "Novo título (enter para manter):", default: "" },
      { name: "autor", message: "Novo autor (enter para manter):", default: "" },
      { name: "isbn", message: "Novo ISBN (enter para manter):", default: "" },
      { name: "ano", message: "Novo ano (enter para manter):", default: "" }
    ]);
    const attrs: any = {};
    if (answers.titulo) attrs.titulo = answers.titulo;
    if (answers.autor) attrs.autor = answers.autor;
    if (answers.isbn) attrs.isbn = answers.isbn;
    if (answers.ano) attrs.ano = Number(answers.ano);
    const updated = await livroCtrl.updateBook(id, attrs);
    console.log("Atualizado:", updated?.toJSON());
  } else if (op === "remove") {
    const books = await livroCtrl.listBooks();
    if (books.length === 0) { console.log("Nenhum livro cadastrado."); return; }
    const { id } = await inquirer.prompt({
      name: "id",
      type: "list",
      message: "Escolha o livro para remover",
      choices: books.map(b => ({ name: `${b.titulo}`, value: b.id }))
    });
    const ok = await livroCtrl.removeBook(id);
    console.log(ok ? "Removido" : "Não encontrado");
  }
}
