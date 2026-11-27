import {Request, Response} from "express"
import { refriServices } from "../services/refri_services"



class RefriController{
    async getAll(_req: Request, res:Response){
        try {
            console.log("Tudo bem?")
            const data = await refriServices.getAll()
            return res.json(data).status(200)
        } catch (error) {
            console.log(error)
            return res.json({"message": error}).status(404)
        }
    }
    async getById(req: Request, res:Response){
        try {
            const idRefri = req.params.id
            if (!idRefri) return "ID NÃO INSERIDO"
            console.log(req.params)
            const data = await refriServices.getById(idRefri)
            return res.json(data).status(200)
        } catch (error) {
            console.log(error)
            return res.json({"message": error}).status(404)
        }
    }
    async create(req: Request, res: Response){
        try {
            const dados = req.body
            const status = await refriServices.create(dados)
            return res.json(status).status(201)
        } catch (error) {
           console.log(error)
           return res.json({"message": error}).status(404)
        }
    }
    async delete(req: Request, res:Response ){
        try {
            const idRefri = req.params.id
            if (!idRefri) return "ID NÃO INSERIDO"
            console.log(req.params)
            await refriServices.delete(idRefri)
            return res.json({"message": "Refrigerante deletado com sucesso"}).status(201)
        } catch (error) {
            console.log(error)
        }
    }
}

export const refriController = new RefriController()