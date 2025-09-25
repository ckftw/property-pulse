/*CONNECTION TO DATABASE*/
import mongoose from "mongoose";

let connected = false;

const connectDB = async () => {
    mongoose.set('strictQuery', true);

    //IF THE DB IS ALREADY CONNECTED, DONT CONNECT AGAIN
    if (connected) {
        console.log('mongodb is already connected')
        return;
    }

    //CONNECT TO MONGODB
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        connected = true;
    } catch (e) {
        console.log('error', e)
    }
}

export default connectDB