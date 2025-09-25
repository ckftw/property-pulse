'use server';

import connectDB from "@/config/database";
import User from "@/models/User";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";


async function bookmarkProperty(propertyId) {
    //CONNECT TO DB
    await connectDB();
    //GET SESSION USER
    const sessionUser = await getSessionUser();
    //CHECK FOR SESSION
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('Unauthorized or userid is required')
    }

    const { userId } = sessionUser;

    //GET USER FROM DB;
    const user = await User.findById(userId);
    let message;
    let isBookmarked = user.bookmarks.includes(propertyId);
    if (isBookmarked) {
        //REMOVE IF ALREADY BOOKMARK
        user.bookmarks.pull(propertyId);
        message = 'Bookmark removed!';
        isBookmarked = false;
    } else {
        //IF NOT BOOKMARK
        user.bookmarks.push(propertyId);
        message = 'Bookmark Added!';
        isBookmarked = true;
    }

    await user.save();
    revalidatePath('/properties/saved', 'page')
    return {
        message,
        isBookmarked
    }
}

export default bookmarkProperty