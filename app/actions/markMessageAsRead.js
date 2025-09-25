'use server';

import connectDB from "@/config/database";
import Message from "@/models/Message";
import User from "@/models/User";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function markMessageAsRead(messageId) {
    await connectDB();
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('Unauthorized or userid is required')
    }
    const { userId } = sessionUser;

    const message = await Message.findById(messageId);
    if (!message) throw new Error('message not found');

    if (message.recipient.toString() !== userId) {
        throw new Error('unauthorized')
    }

    message.read = !message.read;
    revalidatePath('/messages', 'page');
    await message.save();

    return message.read;
}

export default markMessageAsRead