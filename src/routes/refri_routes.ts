import { Router } from "express";
import { refriController } from "../controllers/refri_controller";


export const refriRouter = Router()

refriRouter.post("/refris/cadastro", refriController.create)
refriRouter.get("/refris", refriController.getAll)