import { Usuario } from "../models/usuarioModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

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

export const loginUsuario = async (req, res)=>{
    try{
        const {email, senha} = req.body;
        const usuario = await Usuario.findOne({email})

        if(!usuario){
            return res.status(400).json({mensagem: "Email ou Senha inválido"})
        }

        const senhaCorreta = await bcrypt.compare(senha, usuario.senha)

        if(!senhaCorreta){
            return res.status(400).json({mensagem: "Email ou Senha inválido"})
        }

        const token = jwt.sign(
            { id: usuario._id, tipo: usuario.tipo }, 
            process.env.JWT_SECRET,                  
            { expiresIn: "1d" }                      
        );

        res.status(200).json({
            mensagem: "Login realizado com sucesso!",
            token,
            usuario: {
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });

    }catch(err){
        res.status(500).json({ mensagem: "Erro na verificação de login", err: err.message });
    }
}