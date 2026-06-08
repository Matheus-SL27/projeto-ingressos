import mongoose from "mongoose";

const Schema = mongoose.Schema
 
const esquemaUsuario = new Schema({
    nome: { type: String, required: true},
    cpf: {type: String, required:true, unique: true},
    dataNascimento: {type:Date, required:true},
    email: {type: String, lowercase: true, required:true},
    senha: {type: String, required: true},
    tipo: { type: String, enum: ['cliente', 'admin'], default: 'cliente' }
}, {collection: 'Usuarios', timestamps: true});

export const Usuario = mongoose.model('Usuario', esquemaUsuario);

