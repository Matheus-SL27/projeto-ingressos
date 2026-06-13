import {Router} from 'express'
import { cadastrarEvento, listarEventos } from '../controllers/eventoController.js';
import { autenticarUsuario, verificarAdmin } from '../middlewares/authMiddleware.js';
const rotas = Router()

rotas.post('/', autenticarUsuario, verificarAdmin, cadastrarEvento)

rotas.get('/', listarEventos)

export default rotas;