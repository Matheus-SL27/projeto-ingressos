import mongoose from "mongoose";

const Schema = mongoose.Schema;

const esquemaCompra = new Schema({
    usuarioId:{type: Schema.Types.ObjectId, ref:'Usuario', required: true},
    eventoId:{type: Schema.Types.ObjectId, ref:'Evento', required: true},
    setorEscolhido:{type: String, required: true},
    quantidade:{type: Number, required: true},
    valorTotal:{type: Number, required: true},
    status:{type: String, enum:['valido', 'utilizado', 'cancelado'], default: 'valido'}
}, { collection: 'Compras', timestamps: true })

export const Compra = mongoose.model('Compra', esquemaCompra)

//Schema.Types.ObjectId serve como uma chave primaria