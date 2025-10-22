# Feature: Adição de Links Sociais ao Perfil (Coach4Me)

Este documento descreve as alterações implementadas para a tarefa de adicionar links de redes sociais (Instagram e LinkedIn) ao perfil dos "coaches".

Conforme a solicitação, as alterações foram aplicadas nos módulos `server` (para persistência dos dados) e `web` (para a interface do usuário), deixando o módulo `mobile` inalterado por enquanto.

---

## 1. Alterações no Módulo `server`

Para que os links pudessem ser salvos e consultados, o backend foi atualizado.

### Banco de Dados

* Foi criada uma nova *migration* do Knex (`...add_social_links_to_users` ou `..._to_coaches`) para adicionar as seguintes colunas à tabela `coaches`:
    * `instagram` (string)
    * `linkedin` (string)

* **Comando para rodar a migração:**
    ```bash
    yarn knex:migrate:latest
    ```

### API (<code>src/controllers/ClassesController.ts</code>)

* **Método `create`:**
    * A função foi atualizada para receber `instagram` e `linkedin` do `request.body`.
    * Esses valores agora são incluídos no `insert` dentro da tabela `coaches` durante a transação de criação de aula.

* **Método `index`:**
    * Nenhuma alteração foi necessária. A consulta `SELECT` já utilizava `coaches.*`, que automaticamente inclui as novas colunas `instagram` e `linkedin` na resposta da API.

---

## 2. Alterações no Módulo `web`

A interface web foi modificada para permitir que os coaches cadastrem seus links e que os alunos os visualizem.

### Página `CoachForm` (Dar Aulas)

* **Formulário:** Foram adicionados dois novos componentes `<Input>` ao formulário de "Seus dados":
    * Input para "Instagram" (com placeholder ex: `https://instagram.com/seu_usuario`)
    * Input para "LinkedIn" (com placeholder ex: `https://linkedin.com/in/seu_usuario`)

* **Estado:** O estado do componente foi atualizado para armazenar os valores de `instagram` e `linkedin`.

* **Submissão:** A função `handleCreateClass` (disparada no `onSubmit`) foi atualizada para enviar os novos campos `instagram` e `linkedin` no corpo da requisição `POST` para a API (`/classes`).

### Componente `CoachItem` (Listagem "Estudar")

* **Interface:** A interface `Coach` foi atualizada para incluir os novos campos opcionais:
    ```typescript
    export interface Coach {
      // ... campos existentes
      instagram?: string;
      linkedin?: string;
    }
    ```

* **Layout (Footer):** Foram adicionados novos botões (`<a>`) ao `footer` do card:
    * Um botão para "Instagram" (com cor `#E1306C`).
    * Um botão para "LinkedIn" (com cor `#0077B5`).

* **Renderização Condicional:** Os botões só são exibidos na tela se o `coach` respectivo possuir um link cadastrado (`coach.instagram && ...`).

* **Funcionalidade:** Os botões usam `target="_blank"` para abrir o link em uma nova aba do navegador.
