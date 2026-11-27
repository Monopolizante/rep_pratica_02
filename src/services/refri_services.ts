import { refriRepositories } from "../repositories/refri_repositories"
import { createRefris } from "../types/interface"
import { Request } from "express"

class RefriServices{
    async getAll(){
        try {
            const data = await refriRepositories.getAll()
            return data
        } catch (error) {
            console.log(error)
        }
    }
    async getById(idRefri: string|string[]){
        try {
            const data = await refriRepositories.getById(idRefri)
            return data
        } catch (error) {
            console.log(error)
        }
    }
    async create(data: createRefris){
        try {
            const status = await refriRepositories.create(data)
            return status
        } catch (error) {
            console.log(error)
        }
    }
    async delete(idRefri: string|string[]){
        try {
            const data = await refriRepositories.delete(idRefri)
            return data
        } catch (error) {
            console.log(error)
        }
    }
}
export const refriServices = new RefriServices()