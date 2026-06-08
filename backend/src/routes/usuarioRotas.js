import {Router} from 'express'
import { cadastrarUsuario } from '../controllers/usuarioController.js'
const rotas = Router()

rotas.post('/cadastro', cadastrarUsuario)

export default rotas; //Export Default, Você usa quando o arquivo tem uma única grande responsabilidade principal, Na hora de importar, você não precisa usar chaves e pode dar o nome que quiser (app.js)