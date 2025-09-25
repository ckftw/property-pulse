'use server';

import Message from "@/models/Message";
import { getSessionUser } from "@/utils/getSessionUser";

async function deleteMessage(messageId) {
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('User ID is required');
    }

    const { userId } = sessionUser;

    const message = await Message.findById(messageId);

    if (message.recipient.toString() !== userId) {
        throw new Error('Unauthorized');
    }

    await message.deleteOne();
}

export default deleteMessage;