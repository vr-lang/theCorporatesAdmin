import { validationResult } from 'express-validator';
import { AppError } from '../utils/AppError.js';

export function handleValidationErrors(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => e.msg);
    return next(new AppError(messages.join(' '), 400, errors.array()));
  }
  return next();
}
