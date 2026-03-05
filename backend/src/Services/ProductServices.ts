import { error } from "node:console";
import { pool } from "../config/db";
import { ActiveCountRow, AssetType, InActiveCountRow, Product, ServiceResponse } from "./ProductServicesInterface";
import { ResultSetHeader } from "mysql2";





const ProductServices = {
  async getProductById(id: number): Promise<Product[]> {
    try {
      const [row] = await pool.execute<any>(
        `SELECT * FROM products WHERE id=${id}`,
      );
      return row;
    } catch (err: any) {
      console.log("error:", err.message);
      throw error;
    }
  },

  async getAllProducts(
    limit: number,
    page: number,
    sortBy: string,
    sort: string,
    search: string,
    filterType: string | undefined,
    min: number ,
    max: number ,
  ): Promise<ServiceResponse<Product>> {
    try {
      const offset = (page - 1) * limit;
      let rows: any[] = [];
      
      if (filterType) {
        console.log("in filtercondition")
        let filterCondition = "";

        if (filterType === "price") {
          filterCondition = `AND price BETWEEN ${min} AND ${max}`;
        }

        if (filterType === "quantity_in_stock") {
          filterCondition = `AND quantity_in_stock BETWEEN ${min} AND ${max}`;
        }

        if (filterType === "expiry") {
          // min & max already DD-MM-YYYY se Date me convert hone chahiye
          filterCondition = `AND expiry BETWEEN '${min}' AND '${max}'`;
        }
        if (!(search == "undefined") && search.trim().length > 0) {
          const [result] = await pool.execute<any[]>(
            `SELECT * FROM products  
          WHERE ( name LIKE '%${search}%' OR category LIKE '%${search}%' OR description LIKE '%${search}%' OR taste_type LIKE '%${search}%') ${filterCondition} ORDER BY ${sortBy} ${sort} LIMIT ${limit} OFFSET ${offset}`,
          );
          rows = result;
        } else {
          const [result] = await pool.execute<any[]>(
            `SELECT * FROM products
            where 1=1
            ${filterCondition}
            ORDER BY ${sortBy} ${sort}
            LIMIT ${limit}
            OFFSET ${offset}`,
          );
          rows = result;
        }

      } else {
        if (!(search == "undefined") && search.trim().length > 0) {
          const [result] = await pool.execute<any[]>(
            `SELECT * FROM products  
          WHERE name LIKE '%${search}%' OR category LIKE '%${search}%' OR description LIKE '%${search}%' OR taste_type LIKE '%${search}%' ORDER BY ${sortBy} ${sort} LIMIT ${limit} OFFSET ${offset}`,
          );
          rows = result;
        } else {
          const [result] = await pool.execute<any[]>(
            `SELECT * FROM products
            ORDER BY ${sortBy} ${sort}
            LIMIT ${limit}
            OFFSET ${offset}`,
          );
          rows = result;
        }
      }

      const [count] = await pool.execute<any[]>(
        `SELECT COUNT(*) as total_products FROM products`,
      );
      const total_count = count[0].total_products;
      return {
        count: total_count,
        data: rows,
      };
    } catch (err: any) {
      console.log("error:", err.message);
      throw error;
    }
  },

  async getActiveStatusCount(){
      const [activeCount] = await pool.execute<ActiveCountRow[]>(
        `SELECT COUNT(*) as activeCount from products where is_active=1`
      )
      return activeCount;
  },
  async getInActiveStatusCount(){
      const [inActiveCount] = await pool.execute<InActiveCountRow[]>(
        `SELECT COUNT(*) as inActiveCount from products where is_active=0`
      )
      return inActiveCount;
  },
  async updateActiveStatus(status: boolean, id: number ,userId:number):Promise<[ResultSetHeader[] , {activeCount:number} , {inActiveCount:number}]> {
    try {
      const [row] = await pool.execute<ResultSetHeader[]>(
        `UPDATE products SET is_active=${status} , modified_by=${userId} , modified_on=NOW() WHERE id=${id}`,
      );
      const activeCount = await this.getActiveStatusCount();
      const inActiveCount = await this.getInActiveStatusCount();
      console.log("row",activeCount[0]);
      return [row , activeCount[0] as  {activeCount:number}   , inActiveCount[0] as {inActiveCount:number} ];
    } catch (err: any) {
      console.log("error:", err.message);
      throw error;
    }
  },

  async deleteProduct(id: number){
    try {
      const [row] = await pool.execute<any[]>(
        `DELETE FROM products WHERE id=${id};`,
      );
      return row;
    } catch (err: any) {
      console.log("error:", err.message);
      throw error;
    }
  },

  async addAssetPath(asset:AssetType , productId:number ,userId:number){
    try{
      // const {path , type} = asset
      const parseAsset = JSON.stringify(asset);
      const [row] = await pool.execute<any[]>(
        `UPDATE products SET asset='${parseAsset}', modified_by=${userId} , modified_on=NOW() where id=${productId}`
      )
      return row;
    }catch(err){
      console.log(err)
       throw error;
    }
  }
};

export default ProductServices;
