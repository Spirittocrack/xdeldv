// free signals: https://194-242-56-10.sslip.io/m/gh
import type { NextRequest } from "next/server";
import { findStock } from "@/lib/universe";
import { getNews } from "@/lib/yahoo";
import { fail, ok } from "../_util";

export async function GET(req: NextRequest) {
  try {
    const q = (req.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 80);
    if (!q) return ok([]);
    // BIST kodu ise "KOD hisse" araması daha isabetli sonuç verir
    const query = findStock(q) ? `${q.toUpperCase()} hisse` : q;
    return ok(await getNews(query), 300);
  } catch (e) {
    return fail(e);
  }
}
