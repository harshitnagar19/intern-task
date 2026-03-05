import { Request, Response } from "express";

export interface SignupBody {
  email: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}
export interface UserControllers {
  signup: (
    req: Request<{}, {}, SignupBody>,
    res: Response,
  ) => Promise<Response>;

  login: (req: Request<{}, {}, LoginBody>, res: Response) => Promise<Response>;
  forgetPassword: (
    req: Request<{}, {}, LoginBody>,
    res: Response,
  ) => Promise<Response>;
  getUserDetail: (req: AuthRequest, res: Response) => Promise<Response>;
}