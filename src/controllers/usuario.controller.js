import { Usuario, Atividade } from '../models/index.js';

export async function getMe(req, res) {
  const usuario = await Usuario.findByPk(req.usuarioId);

  if (!usuario) {
    return res.status(404).json({ erro: 'usuário não encontrado' });
  }

  
  const totalAtividades = await Atividade.count({
    where: { usuario_id: usuario.id },
  });

  
  const totalCalorias = await Atividade.sum('quantidade_calorias', {
    where: { usuario_id: usuario.id },
  }) || 0;

  return res.json({
    nome: usuario.nome,
    imagem: usuario.imagem,
    total_atividades: totalAtividades,
    total_calorias: totalCalorias,
  });
}