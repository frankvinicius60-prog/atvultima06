# Biblioteca de Componentes UI (atv06fn)

Esse é o meu projeto da atividade 06. É uma mini biblioteca de componentes reutilizáveis em React (Button, Badge, Input, Card e Alert), todos estilizados com Tailwind CSS e com variações controladas por props.

## Como rodar

```bash
npm install
npm run dev
```

Pra rodar os testes: `npm test`

## O que eu fiz

**Parte 1 (configuração):** instalei o Tailwind no projeto Vite (`tailwindcss`, `postcss` e `autoprefixer`). No `tailwind.config.js` a diretiva `content` aponta pra `./index.html` e `./src/**/*.{js,jsx}`, assim o Tailwind sabe onde procurar as classes que eu uso. No `index.css` coloquei as três diretivas `@tailwind` e importei esse arquivo no `main.jsx`.

**Parte 2 (biblioteca de UI):** criei os componentes em `src/components/`:
- `Button`: tem `variant="primary"`, `"secondary"` ou `"danger"`, e aceita `disabled`, `onClick` e `className` extra.
- `Badge`: variantes `primary`, `success`, `warning` e `danger`.
- `Input`: recebe `label` e `error`. Se tiver erro, a borda fica vermelha e aparece a mensagem embaixo.
- `Card`: refatorei o Card da semana anterior, trocando o CSS tradicional por classes do Tailwind. Aceita `titulo`, `rodape` e `children`.

**Parte 3 (desafio):** criei o `Alert`, que aceita as variantes `success`, `error` e `warning`. Dependendo da variante, mudam a cor de fundo, a borda, a cor do texto e o ícone.

Pra juntar as classes dinâmicas eu usei a biblioteca `clsx`. Um detalhe que aprendi: eu não usei template literal tipo `` `bg-${cor}-500` ``, porque o Tailwind lê o código como texto e não consegue achar classes montadas assim, então elas não entram no CSS final. Por isso, em cada componente tem um objeto com as classes completas de cada variante, e a prop só escolhe qual usar. Conferi no build que as classes entraram no CSS.

## Parte 4 – Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

**Vantagens:**
- O estilo fica dentro do próprio componente, então não preciso ficar pulando entre o `.jsx` e o `.css`. Isso combina bem com a ideia de componente.
- Não preciso inventar nomes de classe (tipo `.card-titulo-azul`) e não tenho risco de duas classes com o mesmo nome se atropelarem, porque o CSS tradicional é global.
- Fica mais rápido de desenvolver, e o design fica consistente porque uso sempre os mesmos valores de cor e espaçamento.
- Pra variações com props é fácil: troco as classes de acordo com a prop.
- No build, só as classes que eu usei entram no CSS final, então o arquivo fica pequeno.

**Desvantagens:**
- O `className` fica grande e meio poluído, e no começo é difícil de ler.
- Tem que aprender os nomes das classes do Tailwind.
- Não dá pra montar nomes de classe dinamicamente (como o `bg-${cor}-500`), tem que escrever completo, senão não funciona.
- Se o mesmo conjunto de classes se repete, dá trabalho. Por isso o ideal é criar componentes (como fiz), senão o código fica repetido.
- O HTML mistura estrutura com estilo, o que algumas pessoas não gostam.

No fim das contas, achei que o Tailwind funciona melhor quando se cria componentes reutilizáveis, porque aí as classes grandes ficam escritas uma vez só.

## Arquivos

- `tailwind.config.js` e `postcss.config.js`: configuração (Parte 1)
- `src/components/`: Button, Badge, Input, Card e Alert
- `src/App.jsx`: página que mostra todos os componentes e suas variantes
- `src/App.test.jsx`: testes que eu fiz pra conferir tudo
