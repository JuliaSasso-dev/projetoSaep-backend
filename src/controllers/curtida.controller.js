import { Curtida, Atividade } from '../models/index.js';

export const toggle = async (req, res) => {
  const { atividadeId } = req.params;
  const usuarioId = req.usuarioId; 

  const existente = await Curtida.findOne({
    where: { usuario_id: usuarioId, atividade_id: atividadeId },
  });

  if (existente) {
    
    await existente.destroy();
  } else {
   
    await Curtida.create({ usuario_id: usuarioId, atividade_id: atividadeId });
  }

  
  const totalCurtidas = await Curtida.count({
    where: { atividade_id: atividadeId },
  });

  res.json({ curtiu: !existente, totalCurtidas });
};