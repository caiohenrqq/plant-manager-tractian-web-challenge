import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { PATHS } from "./lib/i18n";

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === PATHS.pt) {
        return NextResponse.rewrite(
            new URL("/pt/who-we-serve/plant-manager", request.url),
        );
    }

    if (pathname === `/es${PATHS.es}`) {
        return NextResponse.rewrite(
            new URL("/es/who-we-serve/plant-manager", request.url),
        );
    }

    if (pathname === `/en${PATHS.en}`) {
        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
