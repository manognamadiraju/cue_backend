import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000
const DB_URL = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cue.ayqas9t.mongodb.net/?appName=Cue`
// mongodb+srv://manognamadiraju08_db_user:IAhXznoEL5HSaqyG@cue.ayqas9t.mongodb.net/?appName=Cue
import dataRoutes from './Routes/postData.js'
import questionRoutes from "./Routes/questionRoutes.js"

mongoose
    .connect(DB_URL)
    .then(() => {
        console.log('database connected')
    })
    .catch((err) => {
        console.log(err)
    })

const corsOptions = {
    origin: "*",
    credentials: true,            //access-control-allow-credentials:true
    optionSuccessStatus: 200,
}

app.use(cors(corsOptions));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/api/quiz', dataRoutes)
app.use('/api/questions', questionRoutes)

app.listen(PORT, () => {
    console.log(`server running at port ${PORT}`)
})