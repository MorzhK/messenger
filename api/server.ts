import express, {Application} from "express";
import {router} from "./routes/messages.routes";
import cors  from 'cors'
import path from "path";

const app: Application = express()
const PORT = 8000
app.use(express.json())
app.use(cors())
app.use('/messages', router)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.listen(PORT, () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`)
})