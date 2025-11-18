import express from "express";
import { getQuestions, postQuestions } from "../Links/questionsCrud.js";
const router = express.Router();

router.get("/get", getQuestions);
router.post("/post", postQuestions);

export default router