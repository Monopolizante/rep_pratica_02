import { Query } from "pg"
import { pool } from "../connection/connection"
import { Request, response } from "express"
import { createRefris } from "../types/interface"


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
    async getById(idRefri: string|string[]){
        try {
            const response = await pool.query("SELECT * FROM refrigerantes WHERE id_refri = ($1)", [idRefri])
            return response.rows            
        } catch (error) {
            const response = "Id não encontrado"
            console.log(error)
            return response
        }
    }
    async delete(idRefri: string|string[]){
        try {
            const response = await pool.query("DELETE FROM refrigerantes WHERE id_refri = ($1)", [idRefri])
            return response        
        } catch (error) {
            console.log(error)
            return error
        }
    }
}

export const refriRepositories = new RefriRepositories()