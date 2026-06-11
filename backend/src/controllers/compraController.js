import { Compra } from "../models/compraModel.js";
import { Evento } from "../models/eventoModel.js";


export const realizarCompra = async (req, res)=>{
    try{
        const {eventoId, setorEscolhido, quantidade} = req.body //puxe apenas o que o usuario do front pode enviar
        const usuarioId = req.usuarioId
        if (!quantidade || quantidade < 1 || quantidade > 4) {
            return res.status(400).json({ mensagem: "Você só pode comprar entre 1 and 4 ingressos por pedido." });
        }// se não ter nada na variavel sou comprar mais de 4 ingressos, isso vai barrar e cancelar essa função realizar compra

        const buscarEvento = await Evento.findById(eventoId)

        if(!buscarEvento){
            return res.status(404).json({ mensagem: "Evento não encontrado" });
        } //res.send('Evento encontrado!')

        const setor = buscarEvento.setores.find(s=>s.nome === setorEscolhido)//o 's' representa os nomes dos setores e compara com o escolhido pelo usuario
        if(!setor){
            return res.status(404).json({ mensagem: "Setor não encontrado" });
        }

        const comprasAnteriores = await Compra.find({ usuarioId, eventoId, status: "valido" }); // Busca todas as compras válidas desse usuário para ESSE evento específico
        
        const totalJaComprado = comprasAnteriores.reduce((soma, compra) => soma + compra.quantidade, 0); // Soma as quantidades de ingressos das compras que ele já fez

        if (totalJaComprado + quantidade > 4) {
            return res.status(400).json({ 
                mensagem: `Limite excedido! Você já possui ${totalJaComprado} ingressos para este evento. Só pode comprar mais ${4 - totalJaComprado}.` 
            });
        }

        if (setor.ingressosTotais < quantidade) {
            return res.status(400).json({ mensagem: `Estoque insuficiente! Restam apenas ${setor.ingressosTotais} ingressos neste setor.` });
        }
  
        setor.ingressosTotais -= quantidade;
        await buscarEvento.save();

        const novaCompra = await Compra.create({
            usuarioId,
            eventoId,
            setorEscolhido,
            quantidade,
            valorTotal: setor.preco * quantidade // Multiplica o preço unitário pela quantidade
        });

        res.status(201).json({ 
            mensagem: "Compra realizada com sucesso! Aproveite o evento.", 
            compra: novaCompra 
        });

    }catch(err){
        res.status(500).json({ mensagem: "Erro ao processar compra", err: err.message });
    }
}