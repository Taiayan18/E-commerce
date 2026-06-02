import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import { routes } from "./routes/productRouter.js"
dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())



await connectDB()

app.use("/api/product", routes)

const PORT = process.env.PORT

app.listen(PORT, ()=> {
    console.log(`Server is Running With ${PORT}`);
    
})