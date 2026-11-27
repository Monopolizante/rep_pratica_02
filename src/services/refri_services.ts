import { refriRepositories } from "../repositories/refri_repositories"

class RefriServices{
    async getAll(){
        try {
            const data = await refriRepositories.getAll()
            return data
        } catch (error) {
            console.log(error)
        }
    }
    async create(data: object){
        const status = await refriRepositories.create(data)
        return status
    }
}
export const refriServices = new RefriServices()