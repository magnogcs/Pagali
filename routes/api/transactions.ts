import { define } from "../../utils.ts";
import { listTransactions, PagaliConfigError } from "../../lib/pagali.ts";
import { parseQuery } from "../../lib/query.ts";

export const handler = define.handlers({
  async GET(ctx) {
    const url = new URL(ctx.req.url);
    const query = parseQuery(url.searchParams);
    try {
      const result = await listTransactions(query);
      return new Response(JSON.stringify(result), {
        headers: { "content-type": "application/json" },
      });
    } catch (err) {
      const status = err instanceof PagaliConfigError ? 500 : 502;
      const message = err instanceof Error ? err.message : "Erro inesperado.";
      return new Response(JSON.stringify({ error: message }), {
        status,
        headers: { "content-type": "application/json" },
      });
    }
  },
});
