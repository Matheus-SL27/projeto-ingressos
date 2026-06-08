import mongoose from "mongoose";

const Schema = mongoose.Schema;

const esquemaSetor = new Schema({
    nome:{ type: String, required: true },
    preco:{ type: Number, required: true },
    ingressosTotais:{ type: Number, required: true },
    ingressosVendidos: { type: Number, default:0 }
}, {_id: false})


const esquemaEvento = new Schema({
    nome:{ type: String, required: true },
    descricao:{ type: String, required: true },
    tipo:{ type: String, required: true, enum:['show', 'palestra', 'workshop', 'teatro','esporte', 'outro']},
    dataEvento:{ type: Date, required: true},
    aberturaVendas:{ type: Date, required: true},
    local:{ type: String, required: true},
    horario:{ type: String, required: true},
    proibido:{ type: [String] },
    permitido:{ type: [String] },
    setores:[esquemaSetor]
}, {collection: 'Eventos', timestamps:true})

export const Evento = mongoose.model('Evento', esquemaEvento);


