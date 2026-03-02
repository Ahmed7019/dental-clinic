import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { asyncHandler } from "../../core/asyncHandler";
import { ApiResponse } from "../../core/ApiResponse";

const authService = new AuthService();

export const register = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await authService.register(req.body);
    res
      .status(201)
      .json(new ApiResponse(201, user, "User registered successfully"));
  },
);

export const login = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { user, token } = await authService.login(req.body);
    res
      .status(200)
      .json(new ApiResponse(200, { user, token }, "Login successful"));
  },
);
