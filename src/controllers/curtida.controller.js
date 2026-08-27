// src/controllers/curtida.controller.js
import { Curtida, Atividade } from '../models/index.js';

export const toggle = async (req, res) => {
  const { atividadeId } = req.params;
  const usuarioId = req.usuarioId; // preenchido pelo middleware requireAuth

  const existente = await Curtida.findOne({
    where: { usuario_id: usuarioId, atividade_id: atividadeId },
  });

  if (existente) {
    // já tinha curtido -> descurtir (regra 3.3/3.4)
    await existente.destroy();
  } else {
    // não tinha curtido -> curtir (regra 3)
    await Curtida.create({ usuario_id: usuarioId, atividade_id: atividadeId });
  }

  // regra 3.6: retorna o total atualizado, já refletindo a persistência
  const totalCurtidas = await Curtida.count({
    where: { atividade_id: atividadeId },
  });

  res.json({ curtiu: !existente, totalCurtidas });
};