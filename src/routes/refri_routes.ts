import { Router } from "express";
import { refriController } from "../controllers/refri_controller";


export const refriRouter = Router()

refriRouter.post("/", refriController.create)
refriRouter.get("/", refriController.getAll)
refriRouter.get("/:id", refriController.getById)
refriRouter.delete("/:id", refriController.delete)