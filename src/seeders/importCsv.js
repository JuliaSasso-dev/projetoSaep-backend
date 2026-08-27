// src/seeders/importCsv.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'csv-parse/sync';
import bcrypt from 'bcrypt';
import { sequelize, Usuario, Atividade } from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ... resto do arquivo continua igual

async function importarUsuarios() {
    const caminho = path.join(__dirname, 'data', 'usuario.csv');
    const conteudo = fs.readFileSync(caminho, 'utf-8');
    const linhas = parse(conteudo, {columns: true, skip_empty_lines: true});

    for (const linha of linhas) {
        const senhaHash = await bcrypt.hash(linha.senha, 10);

        await Usuario.upsert({
            id: Number(linha.id),
            nome: linha.nome,
            email: linha.email,
            nome_usuario: linha.nome_usuario,
            imagem: linha.imagem,
            senha: senhaHash,
        });
    }

    console.log(`${linhas.length} usuários importados.`);
}

async function importarAtividade() {
    const caminho = path.join(__dirname, 'data', 'atividade.csv');
    const conteudo = fs.readFileSync(caminho, 'utf-8');
    const linhas = parse(conteudo, {columns: true, skip_empty_lines: true});


    for (const linha  of linhas) {
       await Atividade.upsert({
    id: Number(linha.id),
    tipo: linha.tipo_atividade,
    distancia_percorrida: Number(linha.distancia_percorrida),
    duracao_atividade: Number(linha.duracao_atividade),
    quantidade_calorias: Number(linha.quantidade_calorias),
    usuario_id: Number(linha.usuario_id),
    });
    }

}

async function main() {
    await sequelize.sync({ force: true });
    await importarUsuarios();
    await importarAtividade();
    await sequelize.close();
}

main();

