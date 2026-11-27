import {Request, Response} from "express"
import { refriServices } from "../services/refri_services"

class RefriController{
    async getAll(_req: Request, res:Response){
        try {
            console.log("Tudo bem?")
            const data = await refriServices.getAll()
            return res.json(data)
        } catch (error) {
            console.log(error)
        }
    }
    async create(req: Request, res: Response){
        try {
            const dados = req.body
            const status = await refriServices.create(dados)
            return res.json(status)
        } catch (error) {
           console.log(error) 
        }
    }
}

export const refriController = new RefriController()