import mongoose from "mongoose";
const Schema = mongoose.Schema;

// --- 1. Calculate 6 months in seconds ---
// (6 months * 30 days/month * 24 hours/day * 60 minutes/hour * 60 seconds/minute)
// Note: This is an approximation. MongoDB's TTL index isn't exact to the millisecond.
const SIX_MONTHS_IN_SECONDS = 6 * 30 * 24 * 60 * 60; // 15,552,000

const questionSchema = new Schema({
    questions: [
        {
            question: { type: String, required: true },
            options: [
                {
                    text: { type: String, required: true },
                    points: { type: Number, required: true },
                },
            ],
        },
    ],
}, {
    // --- 2. Add timestamps ---
    // This automatically adds 'createdAt' and 'updatedAt' fields
    timestamps: true
});

// --- 3. Create the TTL index ---
// This tells MongoDB to look at the 'createdAt' field and delete the
// document after 'SIX_MONTHS_IN_SECONDS' have passed.
questionSchema.index({ createdAt: 1 }, { expireAfterSeconds: SIX_MONTHS_IN_SECONDS });


export default mongoose.model("QuestionList", questionSchema);