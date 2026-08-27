import { Atividade, Usuario, Curtida, Comentario } from '../models/index.js';

const POR_PAGINA = 4;

export async function listar(req, res) {
  try {
    const { tipo, pagina = 1 } = req.query;
    const paginaAtual = Number(pagina);

    const where = tipo ? { tipo } : {};

    const { count, rows } = await Atividade.findAndCountAll({
      where,
      include: [Usuario],
      order: [['createdAt', 'DESC']],
      limit: POR_PAGINA,
      offset: (paginaAtual - 1) * POR_PAGINA,
    });

    const atividadesFormatadas = await Promise.all(
      rows.map(async (atividade) => {
        const totalCurtidas = await Curtida.count({ where: { atividade_id: atividade.id } });
        const totalComentarios = await Comentario.count({ where: { atividade_id: atividade.id } });

        let curtidoPeloUsuario = false;
        if (req.usuarioId) {
          const curtida = await Curtida.findOne({
            where: { atividade_id: atividade.id, usuario_id: req.usuarioId },
          });
          curtidoPeloUsuario = !!curtida;
        }

        return {
          id: atividade.id,
          tipo: atividade.tipo,
          distanciaKm: atividade.distancia_percorrida / 1000,
          duracaoHoras: (atividade.duracao_atividade / 60).toFixed(1),
          calorias: atividade.quantidade_calorias,
          createdAt: atividade.createdAt,
          usuario: { nome: atividade.Usuario.nome, imagem: atividade.Usuario.imagem },
          totalCurtidas,
          totalComentarios,
          curtidoPeloUsuario,
        };
      })
    );

    res.json({
      atividades: atividadesFormatadas,
      totalPaginas: Math.ceil(count / POR_PAGINA),
      paginaAtual,
    });
  } catch (erro) {
    console.error('Erro ao listar atividades:', erro);
    res.status(500).json({ erro: 'erro ao buscar atividades' });
  }
}