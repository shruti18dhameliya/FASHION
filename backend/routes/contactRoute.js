import express from "express";
import { addContact, getContacts } from "../controllers/contactController.js";

const contactRouter = express.Router();

contactRouter.post("/add", addContact);

contactRouter.get("/list", getContacts);

export default contactRouter;