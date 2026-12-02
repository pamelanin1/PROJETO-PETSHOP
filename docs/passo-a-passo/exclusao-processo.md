# Passo a passo: exclusao de processo

Fluxo: botao "Excluir" na listagem -> `GET /processos/:id/exclusao` (pagina de confirmacao) -> botao "Confirmar exclusao" -> `POST /processos/:id/exclusao` -> service remove o registro -> redirect para `/processos`.

Arquivos alterados/criados:

- `src/modules/processo/processo.service.ts`
- `src/modules/processo/processo.controller.ts`
- `views/processo/index.ejs`
- `views/processo/exclusao.ejs` (novo)

## 1. Service: metodo `remove`

Em `src/modules/processo/processo.service.ts`, adicione ao final da classe `ProcessoService`:

```ts
    async remove(id: number): Promise<boolean> {
        const processo = await this.findOne(id);

        if(!processo) return false;

        await processo.remove();

        return true;
    }
```

Retorna `false` se o processo nao existir (nada e excluido). `remove()` esta disponivel porque a entidade `Processo` estende `BaseEntity`.

## 2. Controller: rotas de confirmacao e exclusao

Em `src/modules/processo/processo.controller.ts`, adicione ao final da classe `ProcessoController`:

```ts
    @Get(':id/exclusao')
    @Render('processo/exclusao')
    async confirmarExclusao(@Param('id') id: number): Promise<object> {
        const processo = await this.processoService.findOne(id);

        if(!processo) {
            throw new Error('Processo não encontrado');
        }

        return { processo, _h: helpers };
    }

    @Post(':id/exclusao')
    @Redirect('/processos')
    async excluir(@Param('id') id: number): Promise<void> {
        await this.processoService.remove(id);
    }
```

O `GET` exibe a pagina de confirmacao; o `POST` (formularios HTML nao suportam `DELETE`) executa a exclusao e volta para a listagem. Os imports `Get`, `Post`, `Param`, `Redirect` e `Render` e o `helpers` ja existem no arquivo.

## 3. View: link Excluir na listagem

Em `views/processo/index.ejs`, na coluna de acoes, logo apos o link "Atualizar":

```ejs
<a href="/processos/<%= processo.id %>/exclusao" class="btn btn-sm btn-danger">Excluir</a>
```

## 4. View: pagina de confirmacao

Crie `views/processo/exclusao.ejs`:

```ejs
<h3 class="mt-5">Exclusão de Processo</h3>

<div class="alert alert-warning mt-3">
    Deseja realmente excluir o processo abaixo? Esta ação não pode ser desfeita.
</div>

<dl class="row">
    <dt class="col-sm-3">Número</dt>
    <dd class="col-sm-9"><%= processo.numero %></dd>
    <dt class="col-sm-3">Data</dt>
    <dd class="col-sm-9"><%= dateFormat(processo.data) %></dd>
    <dt class="col-sm-3">Interessado</dt>
    <dd class="col-sm-9"><%= processo.interessado %></dd>
    <dt class="col-sm-3">Situação</dt>
    <dd class="col-sm-9"><%- _h.rotuloSituacao(processo.situacao) %></dd>
</dl>

<form action="/processos/<%= processo.id %>/exclusao" method="post">
    <button type="submit" class="btn btn-danger">Confirmar exclusão</button>
    <a href="/processos" class="btn btn-secondary">Cancelar</a>
</form>
```

## 5. Testar

1. `docker compose up -d` e `npm run start:dev`
2. Acesse http://localhost:3000/processos e clique em "Excluir"
3. Na pagina de confirmacao, clique em "Confirmar exclusao" (ou "Cancelar" para voltar)
