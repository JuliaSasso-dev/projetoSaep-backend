import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Usuario } from '../models/index.js';

export async function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({erro: 'email ou senha obrigatório'});
  }

  const usuario = await Usuario.findOne({ where: {email}});
  if (!usuario) {
    return res.status(401).json({erro: 'email ou senha incorreta'});
  }

  const senhaConfere = await bcrypt.compare(senha, usuario.senha);
  if(!senhaConfere) {
    return res.status(401).json({erro: 'email ou senha incorreta'});
  }

  const token = jwt.sign(
    {id: usuario.id},
    process.env.JWT_SECRET,
    {expiresIn: process.env.JWT_EXPIRES_IN}
  );

  return res.json({
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      foto_perfil: usuario.foto_perfil,
    },
  });
}