import { Comentario } from '../models/index.js';

export const create = async (req, res) => {
  const { atividadeId } = req.params;
  const { texto } = req.body;

  
  if (!texto || texto.trim().length === 0) {
    return res.status(400).json({ message: 'não é possível enviar um comentário vazio' });
  }

 
  if (texto.trim().length <= 2) {
    return res.status(400).json({ message: 'comentário muito curto' });
  }

  const comentario = await Comentario.create({
    texto: texto.trim(),
    usuario_id: req.usuarioId,
    atividade_id: atividadeId,
  });

 
  res.status(201).json(comentario);
};