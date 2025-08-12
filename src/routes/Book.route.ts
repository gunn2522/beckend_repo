import { Router } from "express";
import jwtUtils from "../utils/jwtUtils";
import catchAsync from "../utils/catchAsync";
import BookController from "../controllers/Book.controller";

export const BookRoute = Router();

// 🚀 Public routes
BookRoute.get("/", BookController.getAllBooks);
BookRoute.get("/:id", BookController.getBookById);

// 🔒 Example: if you want protected routes for creating/updating books
// BookRoute.use(catchAsync(jwtUtils.jwtMiddleware));
// BookRoute.post("/", BookController.createBook);
// BookRoute.delete("/:id", BookController.deleteBook);
