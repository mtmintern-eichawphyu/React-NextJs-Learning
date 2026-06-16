import { NextResponse } from "next/server";
import db from "@/lib/db";
import {cookies} from "next/headers";

export async function POST(request){
    try{
        const {username,password} = await request.json();
        const [rows] = await db.query("SELECT * FROM users WHERE username = ? AND password = ?", [username,password]);

        if(rows.length === 0){
            return NextResponse.json(
                {success:false,message:"Wrong Username or Password!"},
                {status:401}
            );
        }

        const cookieStore = await cookies();
        const expiresAt = new Date(Date.now()+24 * 60* 60*1000);
        const sessionId = `user-session-${rows[0].id}`;

        cookieStore.set("session_id",sessionId,{
            httpOnly:true,
            expires:expiresAt,
            path:"/",
        });

        return NextResponse.json({success:true,message:"Login successful!"})

    }catch(error){
        console.error("Login API Error:",error);
        return NextResponse.json(
            {success:false,message:"Database connection lost!"},
            {status:500}
        );

    }
}