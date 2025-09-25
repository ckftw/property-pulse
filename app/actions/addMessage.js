"use server";

import cloudinary from "@/config/cloudinary";
import connectDB from "@/config/database";
import Message from "@/models/Message";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function addMessage(previousState, formData) {
    console.log("add-property-action");
    await connectDB();
    //GET USER/SESSION DETAILS
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('user-id-is-required')
    }
    const { userId } = sessionUser;

    //A USER CANNOT SEND MESSEGE TO HIMSELF WHO HAS LISTED PROPERTY
    const recipient = formData.get('recipient')
    if (userId === recipient) {
        return { error: ' You cannot send message to yourself' }
    }

    //CREATE NEW MESSAGE OBJECT
    const newMessage = new Message({
        sender: userId,
        recipient,
        property: formData.get('property'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        body: formData.get('body')
    })

    await newMessage.save();
    return {
        submitted: true,

    }

}

export default addMessage;
