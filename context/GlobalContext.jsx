'use client';

import getUnreadMessageCount from "@/app/actions/getUnreadMessageCount";
import { useSession } from "next-auth/react";
import { createContext, useContext, useEffect, useState } from "react";

//CREATING CONTEXT
const GlobalContext = createContext();

//CREATE PROVIDER AND EXPORT
export const GlobalProvider = ({ children }) => {
    const [unreadCount, setUnreadCount] = useState(0);
    const { data: session } = useSession();

    //FETCH ONLY WHEN USER IS LOGGED IN
    useEffect(() => {
        if (session && session.user) {
            getUnreadMessageCount().then((res) => {
                console.log('res', res);
                if (res.count) {
                    setUnreadCount(res.count);
                }
            })
        }
    }, [getUnreadMessageCount, session])
    return (
        <GlobalContext.Provider value={{ unreadCount, setUnreadCount }}>
            {children}
        </GlobalContext.Provider>
    )
}

//CREATE CUSTOM HOOK TO ACCESS CONTEXT;
export const useGlobalContext = () => {
    return useContext(GlobalContext);
}