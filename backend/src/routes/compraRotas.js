import {Router} from "express"
import { realizarCompra } from "../controllers/compraController.js";

const rotas = Router()

rotas.post('/', realizarCompra)

export default rotas;