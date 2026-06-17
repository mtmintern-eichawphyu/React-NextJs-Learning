import { NextResponse } from "next/server";

export function middleware(request){
    const sessionId = request.cookies.get("session_id")?.value; //check browser session_id

    const {pathname} = request.nextUrl; //take url user want to go

    const isProtectedRoute = pathname === "/" || pathname.startsWith("/products");

    const isLoginPage = pathname === "/login";

    if(!sessionId && isProtectedRoute){
        return NextResponse.redirect(new URL("/login",request.url));
    }

    if(sessionId && isLoginPage){
        return NextResponse.redirect(new URL("/",request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher:[
        '/',
        '/products/:path*',
        '/api/:path*',
        '/login']
}