import {NextFunction, Request, Response} from "express";
import {badRequestError} from "../errors/bad-request-error";

export const hasValidId = (req: Request, res: Response, next: NextFunction) => {
  if (Number.isNaN(+req.params.id)) {
    throw new badRequestError('Invalid ID');
  }

  next();
};