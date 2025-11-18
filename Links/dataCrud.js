import validateDate from '../Utils/validateData.js';
import Data from '../Models/Data.js';
import {dataValidationMessages} from '../Utils/messages.js'

export const postData = async (req, res) => {
    const reqBody = req.body;

    const data = {
        name : reqBody?.name,
        email : reqBody?.email,
        phone : reqBody?.phone,
        linkedIn: reqBody?.linkedIn,
        score: reqBody?.score
    }

    const validateDataRes = validateDate(data)

    if (validateDataRes == 0) {
        const foundEmail = await Data.findOne({email: data.email});

        if(foundEmail){
            return res.status(409).json({"message" : "User with email already submitted"})
        }

        const foundPhone = await Data.findOne({phone: data.phone});

        if(foundPhone){
            return res.status(409).json({"message" : "User with phone number already submitted"})
        }

        const newData = new Data(data)
        
        await newData.save()

        return res.status(200).json({"message": "Data saved"})
    } else {
        res.status(403).json({"message": dataValidationMessages[validateDataRes]})
    }
}
