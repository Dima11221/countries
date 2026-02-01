import {Request, Response, NextFunction} from 'express';

const allowedOrigins = ['https://www.w3.org'];

export const customCors = (req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin ?? '';

  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
}