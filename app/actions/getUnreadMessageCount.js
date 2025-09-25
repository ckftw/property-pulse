"use server";

import connectDB from "@/config/database";
import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";

async function getUnreadMessageCount() {
    try {
        await connectDB();
        const sessionUser = await getSessionUser();

        if (!sessionUser || !sessionUser.userId) {
            return {
                success: false,
                error: "Unauthorized",
                count: 0,
            };
        }

        const { userId } = sessionUser;

        //GET UNREAD MESSAGES COUNT
        const count = await Message.countDocuments({
            recipient: userId,
            read: false,
        });
        return {
            success: true,
            count,
        };
    } catch (error) {
        console.error("Error fetching unread message count:", error);
        return {
            success: false,
            error: "Failed to fetch unread messages",
            count: 0,
        };
    }
}

export default getUnreadMessageCount;
