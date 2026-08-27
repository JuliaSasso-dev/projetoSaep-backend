import {Usuario, Atividade} from '../models/index.js';

const NOME_USUARIO_EMPRESA = 'saepsaude';

export async function getEmpresa(req, res) {
    const empresa = await Usuario.findOne({
        where: {nome_usuario: NOME_USUARIO_EMPRESA},
    });

    if (!empresa) {
        return res.status(404).json({erro: 'empresa não encontrada'});
    }

    const totalAtividades = await Atividade.count({
        where: {usuario_id: empresa.id},
    });

    const totalCalorias = await Atividade.sum('quantidade_calorias', {
        where: {usuario_id: empresa.id },
    }) || 0;

    return res.json({
        nome: empresa.nome,
        imagem: empresa.imagem,
        total_atividades: totalAtividades,
        total_calorias: totalCalorias,
    });
}