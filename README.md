# 📚 Sistema de Gerenciamento de Biblioteca (POO com TypeScript)

Este projeto foi desenvolvido como trabalho da disciplina de Programação Orientada a Objetos, aplicando na prática os principais pilares da POO: **encapsulamento, herança, polimorfismo e abstração**, além de persistência de dados e modularização.

A aplicação é executada via **linha de comando (CLI)** e permite gerenciar livros, membros e empréstimos de forma simples e organizada.

---

## 🧱 Tecnologias Utilizadas

- **Node.js**
- **TypeScript**
- **ts-node**
- **date-fns**
- **Módulo FS (File System)** para salvar dados em JSON

---

## 📚 Funcionalidades Implementadas

### 🔹 1. Cadastro de Livros
- Adicionar novo livro  
- Listar todos os livros cadastrados  
- Atualizar informações de um livro  
- Remover livro  

### 🔹 2. Cadastro de Membros
- Adicionar novo membro  
- Listar membros cadastrados  
- Atualizar membro  
- Remover membro  

### 🔹 3. Gerenciamento de Empréstimos
- Registrar empréstimo  
- Registrar devolução  
- Listar empréstimos ativos  
- Listar histórico de empréstimos  

---

## 🏛️ Pilares da Programação Orientada a Objetos

### ✔️ Encapsulamento
Todos os atributos das classes estão privados, acessados e modificados por getters e setters.

### ✔️ Herança
A classe **Pessoa** é a classe base, e **Membro** herda dela.

### ✔️ Polimorfismo
Classes reescrevem métodos como `toString()` para apresentar dados de forma personalizada.

### ✔️ Abstração
Classes representam entidades reais: Livro, Pessoa, Membro e Empréstimo.

---

## 🗂️ Estrutura de Pastas

```
src/
│── models/
│   ├── Livro.ts
│   ├── Pessoa.ts
│   ├── Membro.ts
│   └── Emprestimo.ts
│
│── controllers/
│   ├── emprestimoController.ts
│   ├── livroController.ts
│   └── membroController.ts
│
│── cli/
│   ├── livroMenu.ts
│   ├── membroMenu.ts
│   ├── emprestimoMenu.ts
│   └── menu.ts
```

---

## 💾 Persistência de Dados

Os dados são salvos automaticamente em:

```
/data/books.json
/data/members.json
/data/loans.json
```

Assim, nada se perde mesmo após encerrar o programa.

---

## ▶️ Como Executar o Projeto

### 1. Instale as dependências:
```bash
npm install
```

### 2. Execute o sistema:
```bash
npm run start
```

Ou:

```bash
npx ts-node src/index.ts
```

---

## 💡 Exemplos de Ações Possíveis

- Cadastrar um novo livro  
- Editar um membro existente  
- Ver todos os empréstimos ainda não devolvidos  
- Registrar a devolução de um livro  
- Ver todo o histórico de empréstimos  

---

## 🧪 Testes e Validação

Foram realizados testes manuais para garantir:

- Criação, listagem e exclusão de livros  
- Criação, listagem e exclusão de membros  
- Empréstimo funcionando corretamente  
- Devolução salvando histórico  
- Persistência de dados funcionando sem erros  

---

## 🔧 Melhorias Futuras Sugeridas

- Implementar interface gráfica (Electron ou web)  
- Migrar persistência para SQLite ou MongoDB  
- Implementar sistema de login (bibliotecário)  
- Adicionar controle de atraso e multas  
- Gerar relatórios automáticos  

---

## 👥 Autor

- João Vítor Goes

---
