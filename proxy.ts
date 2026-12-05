import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const locales = ["en", "sr"];

function getLocale(request: NextRequest) {
  // Vercel sets the visitor's country on every request.
  const country = request.headers.get("x-vercel-ip-country");

  if (country === "RS" || country === "BA" || country === "ME") {
    return "sr";
  }

  const acceptLanguage = request.headers.get("accept-language") || "";

  if (acceptLanguage.toLowerCase().includes("sr")) {
    return "sr";
  }

  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.includes("/api/") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return;
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) {
    return;
  }

  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const locale = cookieLocale && locales.includes(cookieLocale)
    ? cookieLocale
    : getLocale(request);

  request.nextUrl.pathname = `/${locale}${pathname}`;

  return NextResponse.redirect(request.nextUrl);
}