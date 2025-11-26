import inquirer from "inquirer";
import { livroMenu } from "./livroMenu";
import { membroMenu } from "./membroMenu";
import { emprestimoMenu } from "./emprestimoMenu";

export async function mainMenu() {
  while (true) {
    const { op } = await inquirer.prompt({
      name: "op",
      type: "list",
      message: "Menu principal",
      choices: [
        { name: "Gerenciar livros", value: "livros" },
        { name: "Gerenciar membros", value: "membros" },
        { name: "Empréstimos", value: "emprestimos" },
        { name: "Sair", value: "sair" }
      ]
    });

    if (op === "sair") break;
    if (op === "livros") await livroMenu();
    if (op === "membros") await membroMenu();
    if (op === "emprestimos") await emprestimoMenu();
  }
}
