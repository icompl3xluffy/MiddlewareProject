import jwt from 'jsonwebtoken';


export function signToken({ _id, email, username }) {
  return jwt.sign({ _id, email, username }, process.env.JWT_SECRET, {
    expiresIn: '2h',
  });
}

export function authMiddleware(req, res, next) {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer ')) {
    token = token.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ message: 'No token, please log in.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
}