import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, lerToken, loginLigado } from "@/lib/sessao";
import { midiaLiberada } from "@/lib/link-midia";

// Tudo do Bastidor (páginas, ações, imagens, vídeos, PDFs) exige login.
// Só a tela de login e os arquivos internos do Next ficam abertos.
export async function middleware(req: NextRequest) {
  if (!loginLigado()) return NextResponse.next();
  const { pathname, search } = req.nextUrl;
  if (pathname === "/login") return NextResponse.next();
  // Entradas que não dependem do login (cada uma confere a própria assinatura):
  // retorno do Instagram (estado assinado), fila de publicação (CRON_SECRET) e
  // imagem que a Meta baixa para publicar (link assinado e temporário) e leitura dos ajustes (AJUSTES_API_KEY).
  if (pathname === "/api/instagram/retorno" || pathname === "/api/publicar/tick" || pathname === "/api/ajustes" || pathname === "/api/pecas") return NextResponse.next();
  if (pathname.startsWith("/midia/") && (await midiaLiberada(pathname, req.nextUrl.searchParams.get("exp"), req.nextUrl.searchParams.get("sig"))))
    return NextResponse.next();
  if (await lerToken(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  if (req.method !== "GET" && req.method !== "HEAD") return new NextResponse("Não autorizado", { status: 401 });
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = pathname === "/" ? "" : `?volta=${encodeURIComponent(pathname + search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt).*)"],
};
