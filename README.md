# Lista de tarefas

Aplicação de lista de tarefas para o navegador. Dá para incluir um item, marcá-lo como concluído, editar, remover e filtrar a lista. O que você anota fica salvo neste navegador.

![Lista de tarefas no desktop, com itens pendentes e um concluído](docs/screenshot-desktop.png)

A tela se ajusta ao celular: o campo e o botão ocupam a largura, e as ações de cada item ficam abaixo do texto.

![Lista de tarefas no celular](docs/screenshot-mobile.png)

## Stack

- [Angular](https://angular.dev/) 18
- TypeScript
- HTML e CSS
- Testes com Karma e Jasmine
- Persistência com `localStorage`

## Funcionalidades

- Adicionar tarefa pelo botão ou com Enter. Texto vazio ou só com espaços é ignorado, e o campo é limpo depois de incluir.
- Marcar como concluída e reabrir.
- Editar o texto. Uma edição vazia não substitui o que já estava escrito.
- Remover um item específico, mesmo quando o texto se repete.
- Filtrar por todas, pendentes ou concluídas.
- Limpar as concluídas de uma vez.
- Guardar a lista no navegador e recuperá-la ao recarregar a página.
- Layout responsivo, com rótulos visíveis, foco no teclado, botões com área de toque confortável e aviso para leitor de tela quando a lista muda.

## Como rodar

É preciso ter [Node.js](https://nodejs.org/) 18.19 ou mais recente, e npm. Os testes usam o Chrome ou o Chromium instalado na máquina.

```bash
npm install
npm start
```

Abra [http://localhost:4200](http://localhost:4200).

### Testes

```bash
npm test
```

O comando roda a suíte uma vez, no Chrome headless, e encerra.

### Build de produção

```bash
npm run build
```

Os arquivos ficam em `dist/todoList/browser`.

## Deploy na Vercel

O `vercel.json` já aponta o build para a pasta que o Angular gera:

- comando: `npm run build`
- diretório de saída: `dist/todoList/browser`
- rotas desconhecidas voltam para `index.html`, para a página abrir direto pelo endereço

Para publicar:

1. Entre em [vercel.com/new](https://vercel.com/new) e importe este repositório.
2. Confirme o diretório de saída `dist/todoList/browser` se a Vercel pedir.
3. Faça o deploy.

## Demo

Ainda não há um endereço publicado. Depois do deploy, troque o link abaixo pelo da Vercel:

[Abrir a demo](https://seu-projeto.vercel.app)

## Autor

[Gustavo Godoy](https://github.com/Godoy94) · [LinkedIn](https://www.linkedin.com/in/gustavogodoy1994/)
