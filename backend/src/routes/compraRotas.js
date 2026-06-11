import {Router} from "express"
import { realizarCompra } from "../controllers/compraController.js";
import { autenticarUsuario } from "../middlewares/authMiddleware.js";

const rotas = Router()

rotas.post('/',autenticarUsuario, realizarCompra)

export default rotas;