import jwt from 'jsonwebtoken';

export function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(); 
  }

  const [, token] = authHeader.split(' '); 

  if (!token) {
    return next();
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuarioId = payload.id;
  } catch {
    
  }

  next();
}

export function exigirAutenticacao(req, res, next) {
  if (!req.usuarioId) {
    return res.status(401).json({ erro: 'faça login para continuar' });
  }
  next();
}