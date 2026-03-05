import { RowDataPacket } from "mysql2";
import { PathLike } from "node:fs";

export interface Product {
  id: number;
  name: string;
  category: "lunch" | "break" | "dinner";
  price: number;
  description: string | null;
  image_url: string | null;
  taste_type: "sweet" | "salty" | "spicy" | "sour" | "bitter" | "umami" | null;
  quantity_in_stock: number;
  expiry: string;
  is_active: number;
  created_on: string;
  modified_on: string;
}

export interface ServiceResponse<T> {
  count: any;
  data: T[];
}

export interface InActiveCountRow extends RowDataPacket {
  inActiveCount: number;
}
export interface ActiveCountRow extends RowDataPacket {
  activeCount: number;
}

export interface AssetType{
  type:'image' | 'video',
  path:PathLike
};
