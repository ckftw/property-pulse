import connectDB from '@/config/database';
import User from '@/models/User';
import GoogleProvider from 'next-auth/providers/google';


export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: 'consent',
                    access_type: 'offline',
                    response_type: 'code'
                }
            }
        })
    ],
    callbacks: {
        //INVOKED ON SUCCESS SIGN IN
        async signIn({ profile }) {
            console.log('profile', profile)
            //1. CONNECT TO DATABASE
            await connectDB();
            //2. CHECK IF USER EXIST.
            const userExist = await User.findOne({ email: profile.email })
            //3. IF NOT CREATE USER
            if (!userExist) {
                //truncate username if too long
                const username = profile.name.slice(0, 20);
                await User.create({
                    email: profile.email,
                    username,
                    image: profile.picture
                })
            }
            //4 RETURN TRUE TO ALLOW SIGNIN
            return true;
        },
        //SESSION CALLBACK TO MODIFY SESSION OBJECT.
        //WE ARE GETTING THE USER ID FROM DB AND ASSIGNING INSIDE SESSION OBJECT.
        async session({ session }) {
            //1. GET USER FROM DATABASE
            const user = await User.findOne({ email: session.user.email })
            //2. ASSIGN USER ID FROM SESSION.
            session.user.id = user._id.toString()
            //3. RETURN SESSION.
            return session
        }
    }
}