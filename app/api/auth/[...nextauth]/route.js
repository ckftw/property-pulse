
import { authOptions } from "@/utils/authoptions"
import NextAuth from "next-auth/next"


const handler = NextAuth(authOptions)
export {
    handler as GET, handler as POST
}
/*
WHENEVER A GET OR POST REQ IS MADE TO api/auth, the above code will take over
*/