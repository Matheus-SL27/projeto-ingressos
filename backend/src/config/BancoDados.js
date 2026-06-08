import mongoose from "mongoose";

export const conectarBanco = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("🍃 MongoDB conectado com sucesso!")
    }catch(err){
        console.log("Algo deu errado na conexão com o banco de dados!", err.message);
        // Derruba a aplicação se não conseguir conectar ao banco
        process.exit(1);
    }

}; //esse export obriga a usar o mesmo nome no local importado, diferente de export default
