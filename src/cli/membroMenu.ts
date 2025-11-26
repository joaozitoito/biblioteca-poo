import inquirer from "inquirer";
import * as membroCtrl from "../controllers/membroController";

export async function membroMenu() {
  const { op } = await inquirer.prompt({
    name: "op",
    type: "list",
    message: "Membros - escolha",
    choices: [
      { name: "Listar membros", value: "list" },
      { name: "Adicionar membro", value: "add" },
      { name: "Atualizar membro", value: "update" },
      { name: "Remover membro", value: "remove" },
      { name: "Voltar", value: "back" }
    ]
  });

  if (op === "list") {
    const members = await membroCtrl.listMembers();
    console.table(members.map(m => m.toJSON()));
  } else if (op === "add") {
    const answers: any = await inquirer.prompt([
      { name: "nome", message: "Nome:" },
      { name: "matricula", message: "Matrícula:" },
      { name: "endereco", message: "Endereço:" },
      { name: "telefone", message: "Telefone:" }
    ]);
    const m = await membroCtrl.addMember(answers.nome, answers.matricula, answers.endereco, answers.telefone);
    console.log("Membro adicionado:", m.toJSON());
  } else if (op === "update") {
    const members = await membroCtrl.listMembers();
    if (members.length === 0) { console.log("Nenhum membro cadastrado."); return; }
    const { id } = await inquirer.prompt({
      name: "id",
      type: "list",
      message: "Escolha o membro",
      choices: members.map(m => ({ name: `${m.nome} (${m.matricula})`, value: m.id }))
    });
    const answers: any = await inquirer.prompt([
      { name: "nome", message: "Nome (enter para manter):", default: "" },
      { name: "matricula", message: "Matrícula (enter para manter):", default: "" },
      { name: "endereco", message: "Endereço (enter para manter):", default: "" },
      { name: "telefone", message: "Telefone (enter para manter):", default: "" }
    ]);
    const attrs: any = {};
    if (answers.nome) attrs.nome = answers.nome;
    if (answers.matricula) attrs.matricula = answers.matricula;
    if (answers.endereco) attrs.endereco = answers.endereco;
    if (answers.telefone) attrs.telefone = answers.telefone;
    const updated = await membroCtrl.updateMember(id, attrs);
    console.log("Atualizado:", updated?.toJSON());
  } else if (op === "remove") {
    const members = await membroCtrl.listMembers();
    if (members.length === 0) { console.log("Nenhum membro cadastrado."); return; }
    const { id } = await inquirer.prompt({
      name: "id",
      type: "list",
      message: "Escolha o membro para remover",
      choices: members.map(m => ({ name: `${m.nome}`, value: m.id }))
    });
    const ok = await membroCtrl.removeMember(id);
    console.log(ok ? "Removido" : "Não encontrado");
  }
}
