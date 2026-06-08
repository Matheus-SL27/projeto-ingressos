import { Usuario } from "../models/usuarioModel.js";
import bcrypt from 'bcrypt';

export const cadastrarUsuario = async (req, res)=>{
    try{
        const {nome, cpf, dataNascimento, email, senha, tipo} = req.body

        const sal = await bcrypt.genSalt(10);
        const senhaCriptografada = await bcrypt.hash(senha, sal);

        const novoUsuario = await Usuario.create({nome, cpf, dataNascimento, email, senha:senhaCriptografada, tipo})
        res.status(201).json({ mensagem: "Usuário cadastrado com sucesso!", usuario: novoUsuario }); //usuario:novousuario vai ser lido pelo front
    }catch(err){
        res.status(500).json({ mensagem: "Erro interno no servidor", err: err.message });
    }
} 