import QuestionsList from "../Models/QuestionsList.js";

export const getQuestions = async (req, res) => {
    try {
        const questionList = await QuestionsList.findOne().sort({ lastModified: -1 });

        if (!questionList) {
            return res.status(404).json({ message: "No question list found." });
        }

        res.status(200).json(questionList);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const postQuestions = async (req, res) => {
    console.log("here")
    try {
        const newQuestionList = new QuestionsList(req.body);
        const savedQuestionList = await newQuestionList.save();

        res.status(201).json(savedQuestionList);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}