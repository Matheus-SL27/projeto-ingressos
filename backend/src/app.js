import express from "express";
import dotenv from "dotenv"
import { conectarBanco } from "./config/BancoDados.js";
import usuarioRotas from "./routes/usuarioRotas.js" //ele é o meu rotas
import eventoRotas from "./routes/eventoRotas.js"
import compraRotas from "./routes/compraRotas.js"
dotenv.config() //carrega variaveis do .env

const app = express();

app.use(express.json()); //Middleware para fazer o Express entender JSON enviado pelo Nuxt
app.use('/api/usuarios', usuarioRotas); //ele meio que emenda essa url com a que eu fiz no routers, evita conflito com o frontend
app.use('/api/eventos', eventoRotas);
app.use('/api/compras', compraRotas);
conectarBanco();

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta:${PORT}`)
})



//express: Nosso framework para criar as rotas HTTP e gerenciar as requisições.
//mongoose: A biblioteca (ODM) que vai traduzir nossos objetos JavaScript para o MongoDB.
//dotenv: Uma ferramenta crucial para segurança. Ela serve para o Node ler o arquivo .env