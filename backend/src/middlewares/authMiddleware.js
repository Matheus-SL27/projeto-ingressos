import jwt from 'jsonwebtoken'

export const autenticarUsuario = (req, res, next)=>{
    try{
        const authHeader = req.headers.authorization //chega o token mais uma palavra

        if(!authHeader){
            return res.status(401).json({mensage:'Token não fornecido'})
        }
 
        const token = authHeader.split(' ')[1] //separa o bearer do token 

        const decodificado = jwt.verify(token, process.env.JWT_SECRET)

        req.usuarioId = decodificado.id
        req.usuarioTipo = decodificado.tipo

        next() // se por algum motivo o codigo não chegar aqui, o rota compra não vai realizarCompra
    }catch(err){
        res.status(401).json({messagem:'token inválido ou expirado', err:err.message})
    }
}

export const verificarAdmin = (req, res, next)=>{

    try{
        if(req.usuarioTipo !== 'admin'){
            return res.status(403).json({message: 'Acesso negado. Essa área é excluiva para Administradores'})
        }
        next()
    }catch(err){
        res.status(500).json({messagem:'erro inesperado', err:err.message})
    }

    

}


//diferença de req.body para req.header
//.split como funciona 
//duvida, o token que o middlewale vai usar para barrar a rota compras, é o mesmo de login que fizemos no usuariocontroller? se for, como funciona, o front vai logar, o back end vai dar o token pro front e o front vai enviar novamente do back quando fazer a compra, é isso?
// voce disse 'Assim que você roda um res.status().json(), o Express fecha as portas daquela requisição e manda a resposta de volta pro Nuxt ou pro Thunder Client. O ciclo acaba ali.' isso quer dizer que eu não preciso usar os returns em ifs que identificam erros?
