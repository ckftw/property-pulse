"use server";

import cloudinary from "@/config/cloudinary";
import connectDB from "@/config/database";
import Property from "@/models/Property";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function addProperty(formData) {
    console.log("add-property-action");
    await connectDB();
    //GET USER/SESSION DETAILS
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
        throw new Error('user-id-is-required')
    }
    const { userId } = sessionUser;

    //GET FORM DATA
    const amenities = formData.getAll("amenities");
    const images = formData
        .getAll("images")
        .filter((image) => image.name !== "")


    const propertyData = {
        owner: userId,
        type: formData.get('type'),
        name: formData.get('name'),
        description: formData.get('description'),
        location: {
            street: formData.get('location.street'),
            city: formData.get('location.city'),
            state: formData.get('location.state'),
            zipcode: formData.get('location.zipcode'),

        },
        beds: formData.get('beds'),
        baths: formData.get('baths'),
        square_feet: formData.get('square_feet'),
        amenities,
        rates: {
            nightly: formData.get('rates.nightly'),
            weekly: formData.get('rates.weekly'),
            monthly: formData.get('rates.monthly'),
        },
        seller_info: {
            name: formData.get('seller_info.name'),
            email: formData.get('seller_info.email'),
            phone: formData.get('seller_info.phone')
        },
    }

    const imageUrls = [];

    //LOOP AND CONVERT TO BASE64
    for (const imageFile of images) {
        const imageBuffer = await imageFile.arrayBuffer();
        const imageArray = Array.from(new Uint8Array(imageBuffer))
        const imageData = Buffer.from(imageArray);

        //CONVERT TO BASE64
        const imageBase64 = imageData.toString('base64')

        //MAKE REQUEST TO CLOUDINARY
        const result = await cloudinary.uploader.upload(`data:image/png;base64,${imageBase64}`, {
            folder: 'propertypulse'
        });

        imageUrls.push(result.secure_url);
    }

    //ADD TO PROPERTY DATA OBJECT
    propertyData.images = imageUrls
    console.log('propertyData', propertyData)

    //ADD IN DATABASE
    const newProperty = new Property(propertyData);
    await newProperty.save();

    revalidatePath('/', 'layout')
    redirect(`/properties/${newProperty._id}`)
}

export default addProperty;
