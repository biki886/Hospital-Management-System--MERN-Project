import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect("mongodb+srv://bikihaldar2454_db_user:nq3IoQOzs0qgrdKQ@cluster0.ezyyjaj.mongodb.net/MediCore")
    .then(() => {
        console.log("DB CONNECTED")
    })
}