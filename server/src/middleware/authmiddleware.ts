import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/user';


export interface AuthRequest extends Request {
user?: any;
}


export async function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
const header = req.headers.authorization;
if (!header) return res.status(401).json({ message: 'Missing auth header' });
const token = header.split(' ')[1];
try {
const payload: any = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || 'secret');
 const user = await User.findById(payload._id).select("name email");
if (!user) return res.status(401).json({ message: 'User not found' });
req.user = user;
next();
} catch (err) {
return res.status(401).json({ message: 'Invalid token' });
}
}