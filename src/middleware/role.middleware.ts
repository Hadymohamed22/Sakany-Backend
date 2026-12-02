import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error.util";

export function requireRole(...roles: Array<"student" | "owner">) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required"));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(403, "You are not allowed to perform this action"),
      );
    }

    next();
  };
}
