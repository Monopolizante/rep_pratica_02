import { Query } from "pg"
import { pool } from "../connection/connection"

interface createRefris {
    nome: string,
    marca: string,
    sabor: string,
    volume_ml: Float16Array, 
    preco: Float16Array, 
    quantidade_estoque: Int16Array    
}

class RefriRepositories {
    async getAll(){
        const data = await pool.query("SELECT * FROM refrigerantes")
        return data.rows
    }
    async create(data: createRefris){
        try {
            console.log(data)
            const {nome, marca, sabor, volume_ml, preco, quantidade_estoque} = data
            const status = await pool.query("INSERT INTO refrigerantes(nome, marca, sabor, volume_ml, preco, quantidade_estoque) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [nome, marca, sabor, volume_ml, preco, quantidade_estoque]
        )
        return status.rows[0]
        } catch (error) {
            const status = "Erro"
            console.log("Dados Inválidos")
            return status
        }
    }
}

export const refriRepositories = new RefriRepositories()