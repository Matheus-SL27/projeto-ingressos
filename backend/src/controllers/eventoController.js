import { Evento } from "../models/eventoModel.js";

export const cadastrarEvento = async (req, res)=>{
    try{
        const {nome, descricao, tipo, dataEvento, aberturaVendas, local, horario, proibido, permitido, setores} = req.body
        const novoEvento = await Evento.create({nome, descricao, tipo, dataEvento, aberturaVendas, local, horario, proibido, permitido, setores})
        res.status(201).json({ mensagem: "Evento cadastrado com sucesso!", evento: novoEvento });
    }catch(err){
        res.status(500).json({mensagem:"Algo deu errado com o servidor!", err: err.message})
    }
}

export const listarEventos = async (req, res)=>{
    try{
        const eventos = await Evento.find()
        res.status(200).json(eventos)
    }catch(err){
        res.status(500).json({mensagem:"Algo deu errado com a listagem de eventos!", err: err.message})
    }
}