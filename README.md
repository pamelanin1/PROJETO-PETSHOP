# P&M Patinhas — PW2

Projeto adaptado de `pw2-app-web-2026-2-master`, mantendo NestJS, TypeORM, MySQL, EJS, Bootstrap, ValidationView e o padrão MVC utilizado no módulo `processo` original.

## Funcionalidades

- Clientes: cadastro, consulta, atualização e exclusão.
- Animais: cadastro, consulta, atualização e exclusão, vinculados a um cliente cadastrado.
- Serviços: cadastro, consulta, atualização e exclusão (tipo, valor e descrição).
- Categorias: cadastro, consulta, atualização e exclusão.
- Produtos: cadastro, consulta, atualização e exclusão, vinculados a uma categoria cadastrada.

O projeto implementa cinco entidades do modelo conceitual. Os campos sexo e idade foram mantidos do projeto anterior. Cada animal tem um cliente obrigatório, e clientes com animais vinculados não podem ser excluídos antes da transferência ou exclusão dos animais. A chave estrangeira é `FK_clienteID`. Cada produto pertence a uma categoria obrigatória, por meio de `FK_categoriaID`. Categorias com produtos vinculados não podem ser excluídas antes da transferência ou exclusão dos produtos.

## Como executar (Windows / PowerShell)

1. Extraia o ZIP e abra a pasta `PetShop-PW2` no VS Code. Tenha Node.js (22 recomendado) e MySQL instalados e o servidor MySQL em execução.
2. No MySQL Workbench, execute:

   ```sql
   CREATE DATABASE IF NOT EXISTS petshop;
   ```

   O banco `petshop` é o mesmo do projeto atual. Faça backup antes de iniciar a sincronização automática se já houver dados cadastrados.
3. No terminal do VS Code, na raiz do projeto, execute:

   ```powershell
   npm ci
   if (!(Test-Path .env)) { Copy-Item .env.example .env }
   ```

4. Abra o arquivo `.env` e ajuste `DB_USERNAME` e `DB_PASSWORD` para as credenciais do seu MySQL. Confira `DB_HOST`, `DB_PORT` e `DB_NAME` conforme sua configuração. `DB_SYNCHRONIZE=true` permite que o TypeORM crie as tabelas automaticamente no banco de desenvolvimento.
5. Execute:

   ```powershell
   npm run start:dev
   ```

6. Abra http://localhost:3000. Cadastre primeiro um cliente e depois um animal. Os serviços podem ser cadastrados independentemente. Cadastre primeiro uma categoria e depois um produto. O ZIP não contém os registros do MySQL: para transferir dados para outro computador, exporte o banco de origem e importe-o no destino.

## Estrutura e rotas

Cada módulo tem controller, service, entity, module e DTO, seguindo o módulo `processo` do projeto de referência. As páginas EJS ficam em `views/cliente`, `views/animal`, `views/servico`, `views/categoria` e `views/produto`. Os arquivos de configuração, helpers e Bootstrap foram mantidos.

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/clientes`, `/animais`, `/servicos`, `/categorias`, `/produtos` | Listagem |
| GET | `/<módulo>/novo` | Formulário novo |
| POST | `/<módulo>/novo` | Cadastro |
| GET | `/<módulo>/:id/atualizacao` | Formulário de atualização |
| POST | `/<módulo>/:id/atualizacao` | Atualização |
| GET | `/<módulo>/:id/exclusao` | Confirmação de exclusão |
| POST | `/<módulo>/:id/exclusao` | Exclusão |

Os valores de `<módulo>` são `clientes`, `animais`, `servicos`, `categorias` ou `produtos`.

Para o seletor de donos, o módulo Animal inclui um pequeno middleware que disponibiliza os clientes também quando o formulário é exibido novamente por erro de validação. O módulo Produto utiliza o mesmo padrão para disponibilizar as categorias. O restante segue a estrutura do exemplo original.

Os documentos em `docs/passo-a-passo` são os materiais originais de referência e podem mencionar o módulo `processo`.

## Verificação local

Após instalar as dependências, execute `npm run build` e teste as telas no navegador. O projeto foi revisado estaticamente, mas não foi executado com MySQL no ambiente de criação.
