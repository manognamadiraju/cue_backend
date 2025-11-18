import mongoose from "mongoose";
const Schema = mongoose.Schema

const dataSchema = new Schema({
    name : {
        type : String,
        required : true,
    },
    email : {
        type : String,
        required : true,
    },
    phone: {
        type: String,
        required : true,
    },
    linkedIn : {
        type : String,
    },
    score : {
        type : Number,
        required : true,
    }
})

export default mongoose.model('Data', dataSchema)