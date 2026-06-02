import express from "express"
import mongoose from "mongoose"


export const connectDB = async () => {
    try {

        mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDB Connected");
        
        
    } catch (error) {
        console.log("MongoDB is Not Connected");
        
    }
}
