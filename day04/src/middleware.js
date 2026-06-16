import { NextResponse } from "next/server";

export function middleware(request){
    const sessionId = request.cookies.get("session_id")?.value; //check browser session_id

    const {pathname} = request.nextUrl; //take url user want to go

    if(!sessionId && pathname !== "/login"){
        return NextResponse.redirect(new URL("/login",request.url));
    }

    if(sessionId && pathname === "/login"){
        return NextResponse.redirect(new URL("/",request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher:[
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
}