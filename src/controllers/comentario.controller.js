// src/controllers/comentario.controller.js
import { Comentario } from '../models/index.js';

export const create = async (req, res) => {
  const { atividadeId } = req.params;
  const { texto } = req.body;

  // regra 4.3: campo vazio
  if (!texto || texto.trim().length === 0) {
    return res.status(400).json({ message: 'não é possível enviar um comentário vazio' });
  }

  // regra 4.2: mais de 2 caracteres
  if (texto.trim().length <= 2) {
    return res.status(400).json({ message: 'comentário muito curto' });
  }

  const comentario = await Comentario.create({
    texto: texto.trim(),
    usuario_id: req.usuarioId,
    atividade_id: atividadeId,
  });

  // regra 4.5: retorna o comentário criado, já persistido
  res.status(201).json(comentario);
};