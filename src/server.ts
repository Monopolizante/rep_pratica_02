import express from "express"
import { pool } from "./connection/connection"
import { refriRouter } from "./routes/refri_routes"
const app = express()
const port = 3000
app.use(express.json())

app.use("/refris", refriRouter)


app.listen(port, () => {
    console.log("Servidor ligado em http://localhost:"+port)
})