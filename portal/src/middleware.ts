import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, lerToken, loginLigado } from "@/lib/sessao";

// Tudo do Bastidor (páginas, ações, imagens, vídeos, PDFs) exige login.
// Só a tela de login e os arquivos internos do Next ficam abertos.
export async function middleware(req: NextRequest) {
  if (!loginLigado()) return NextResponse.next();
  const { pathname, search } = req.nextUrl;
  if (pathname === "/login") return NextResponse.next();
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
