'use server';

import connectDB from "@/config/database";
import User from "@/models/User";
import { getSessionUser } from "@/utils/getSessionUser";

async function checkBookmarkStatus(propertyId) {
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

    //GET BOOKMARK STATUS 
    let isBookmarked = user.bookmarks.includes(propertyId);
    return {
        isBookmarked
    }
}

export default checkBookmarkStatus