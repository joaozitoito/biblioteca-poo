import { mainMenu } from "./cli/menu";

(async () => {
  console.log("=== Sistema de Biblioteca ===");
  await mainMenu();
  console.log("Até mais!");
  process.exit(0);
})();
