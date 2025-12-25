import mongoose from "mongoose";

const url = process.env.URL


export async function dbConnect() {
    try {
        await mongoose.connect(url)
        console.log("Mongo db Connetced");
    } catch (error) {
        console.log(error);
        
    }

}
