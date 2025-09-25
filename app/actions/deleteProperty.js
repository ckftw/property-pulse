'use server';
import cloudinary from "@/config/cloudinary";
import connectDB from "@/config/database";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";

async function deleteProperty(propertyId) {
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('User id is required')
    }
    //DESTRUCTURE USERID FROM SESSIONUSER
    const { userId } = sessionUser;

    //GET THE PROPERTY
    const property = await Property.findById(propertyId);
    if (!property) {
        throw new Error('Property not found')
    }
    //VERIFY OWNERSHIP
    if (property.owner.toString() !== userId) {
        throw new Error('Unauthorized')
    }

    //EXTRACT PUBLIC ID FROM URL IN IMAGES
    const publicIds = property.images.map((imageUrl) => {
        const parts = imageUrl.split('/');
        return parts.at(-1).split('.').at(0); //r3x6e2jgyq34mxuoktvx
    })

    //DELETE FROM CLOUDNARY
    if (publicIds.length > 0) {
        for (let publicId of publicIds) {
            await cloudinary.uploader.destroy('propertypulse/' + publicId)
        }
    }

    //DELETE PROPERTY
    await property.deleteOne();

    revalidatePath('/', 'layout')

}

export default deleteProperty