import express from "express";
import { postData } from "../Links/dataCrud.js";
const router = express.Router();

router.post("/submit", postData);

export default router