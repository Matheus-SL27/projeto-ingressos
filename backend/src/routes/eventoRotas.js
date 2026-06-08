import {Router} from 'express'
import { cadastrarEvento, listarEventos } from '../controllers/eventoController.js';
const rotas = Router()

rotas.post('/', cadastrarEvento)

rotas.get('/', listarEventos)

export default rotas;