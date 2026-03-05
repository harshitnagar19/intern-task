
import { Request, response, Response } from "express";

interface changeActiveStatusRequest extends Request{
  user?:{ email: string, iat: number, exp: number }
}

interface uploadAssetRequest extends Request{
  user?:{ email: string, iat: number, exp: number }
}

export interface ProductControllers {
  getAllProducts: (req: Request, res: Response) => Promise<Response>;
  changeActiveStatus: (req: changeActiveStatusRequest, res: Response) => Promise<Response>;
  deleteProduct: (req: Request, res: Response) => Promise<Response>;
  uploadProductAssest: (req: uploadAssetRequest, res: Response) => Promise<Response>;
}

export interface InActiveCountRow  {
  inActiveCount: number;
}
export interface ActiveCountRow {
  activeCount: number;
}