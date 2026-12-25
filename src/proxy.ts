import { NextResponse, type NextRequest } from "next/server";
import { detectLang, isLang, LANG_COOKIE } from "@/i18n";

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * `/` serves the visitor's language without changing the URL: the saved choice
 * first, then Accept-Language. `/?lang=es` (the header switch) saves a choice.
 * `/es` and `/en` are the fixed, indexable versions and never pass through here.
 */
export function proxy(request: NextRequest) {
  const chosen = request.nextUrl.searchParams.get("lang");
  if (isLang(chosen)) {
    const response = NextResponse.redirect(new URL("/", request.url));
    response.headers.set("Cache-Control", "no-store");
    response.cookies.set(LANG_COOKIE, chosen, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return response;
  }

  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const lang = isLang(saved) ? saved : detectLang(request.headers.get("accept-language"));
  return NextResponse.rewrite(new URL(`/${lang}`, request.url));
}

export const config = { matcher: "/" };
