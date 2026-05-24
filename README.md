# Loja Integrada - Pagali

Listagem de transações consumindo a API da Pagali.

## Stack

- [Fresh 2](https://fresh.deno.dev/) (Deno) — SSR + Islands.
- [Preact](https://preactjs.com/) +
  [`@preact/signals`](https://preactjs.com/guide/v10/signals/) para os islands.
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite`.
- [Vite](https://vitejs.dev/) para dev/build.
- TypeScript em todo o projeto.

## Requisitos

- [Deno](https://docs.deno.com/runtime/getting_started/installation) 2.x.

## Configuração

```sh
cp .env.example .env
```

Preencha:

| Variável              | Descrição                                              |
| --------------------- | ------------------------------------------------------ |
| `PAGALI_API_BASE_URL` | URL base da API (default `https://api.pagali.com.br`). |
| `PAGALI_API_KEY`      | API key da Pagali.                                     |
| `PAGALI_API_SECRET`   | API secret da Pagali.                                  |

## Execução

```sh
deno task dev      # desenvolvimento com hot reload
deno task build    # build de produção
deno task start    # serve o build
deno task check    # fmt, lint e type-check
```

- `deno task dev` sobe o Vite em `http://localhost:5173`.
- `deno task start` (após `build`) serve o bundle em `http://localhost:8000`.

Se a porta estiver ocupada, o Vite/Deno usa a próxima livre.
