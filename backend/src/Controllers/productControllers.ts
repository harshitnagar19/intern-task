import {
  changeActiveStatusValidationSchema,
  getAllProductValidationSchema,
  uploadProductAssetValidation,
} from "../Validations/ProductValidation";
import ProductServices from "../Services/ProductServices";
import { ProductControllers } from "./productControllersInterface";
import { getIO, getUserId } from "../utils/socket/socket";
import UserServices from "../Services/UserServices";
import { Product } from "../Services/ProductServicesInterface";
import { upload } from "../middleware/multer.middleware";
import fs, { PathLike } from "fs"
const productControllers: ProductControllers = {
  getAllProducts: async (req, res) => {
    try {
      const { value, error } = getAllProductValidationSchema.validate(
        req.query,
      );
      if (error) {
        console.log("validation error");
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }
      const { page, limit, sort, sortBy, search, filterType, min, max } = value;

      const response = await ProductServices.getAllProducts(
        limit,
        page,
        sortBy,
        sort,
        search,
        filterType,
        min,
        max,
      );

      // console.log(response)
      if (response.data.length == 0) {
        return res.status(200).send({
          status: true,
          message: "Products Not Found",
          count: response.count,
          data: response.data,
        });
      }
      const activeCount = await ProductServices.getActiveStatusCount();
      const inActiveCount = await ProductServices.getInActiveStatusCount();
      return res.status(200).send({
        status: true,
        message: "Products Found Sucessfully",
        activeCount: activeCount[0]?.activeCount,
        inActiveCount: inActiveCount[0]?.inActiveCount,
        count: response.count,
        data: response.data,
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error in server at product controller, ${err.message}`,
        data: [],
      });
    }
  },

  changeActiveStatus: async (req, res) => {
    try {
      const { value, error } = changeActiveStatusValidationSchema.validate(
        req.body,
      );
      if (error) {
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }
      const { id, status, socketId } = value;
      let product: any = await ProductServices.getProductById(id);
      console.log("User from header", req.user?.email);

      if (product.length <= 0) {
        return res.status(400).send({
          status: false,
          message: "Wrong product ID",
          data: product,
        });
      }

      const user = await UserServices.getUserByEmail(req.user?.email as string);
      if (user.data.length === 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with entered email",
          data: [],
        });
      }
      const userId = user.data[0]?.id;
      const updatedData = await ProductServices.updateActiveStatus(
        status,
        id,
        userId,
      );
      product = await ProductServices.getProductById(id);
      // console.log("updatedData-------------->", updatedData);
      product[0].activeCount = updatedData[1].activeCount;
      product[0].inActiveCount = updatedData[2].inActiveCount;
      const io = getIO();
      // const userId = getUserId();
      // console.log("userId---------------->",userId)
      if (socketId) {
        io.except(socketId).emit("product_status_changed", {
          productId: id,
          status,
          message: `status for ${product[0].name} is set as ${status} by user ${user.data[0]?.userName}`,
          activeCount: product[0].activeCount,
          inActiveCount: product[0].inActiveCount,
        });
      }

      return res.status(200).send({
        status: true,
        message: "Active Status update sucessfully",
        data: product,
      });
    } catch (err: any) {
      return res.status(500).send({
        status: true,
        message: "Error in change active status",
        data: [],
      });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      // console.log(req.params.id);
      const id: number = Number(req.params.id);
      const socketId = req.headers["x-socket-id"];
      if (!id) {
        return res.status(400).send({
          status: false,
          message: "Id is required in params",
          data: [],
        });
      }

      let product: any = await ProductServices.getProductById(id);
      if (product.length <= 0) {
        return res.status(400).send({
          status: false,
          message: "Wrong product ID",
          data: product,
        });
      }
      await ProductServices.deleteProduct(id);
      //  product = await ProductServices.getAllProducts();

      console.log("deleted product ----->", product[0].name);
      const io = getIO();
      if (socketId) {
        io.except(socketId).emit("product_delete", {
          productId: id,
          message: `Product ${product[0].name} is deleted sucessfully`,
          //  status:product[0].is_active
          // status,
        });
      } else {
        io.emit("product_delete", {
          productId: id,
          message: `Product ${product[0].name} is deleted sucessfully`,
          //  status:product[0].is_active
          // status,
        });
      }
      io.emit("delete-product-ststus-count", {
        status: product[0].is_active,
      });

      return res.status(200).send({
        status: true,
        message: "Product Deleted Sucessfully",
        data: product,
      });
    } catch (err: any) {
      return res.status(500).send({
        status: false,
        message: `Error in server at user product controller, ${err.message}`,
        data: [],
      });
    }
  },

  uploadProductAssest: async (req, res) => {
    try {
      const { value, error } = uploadProductAssetValidation.validate(
        req.params,
      );
      if (error) {
        return res.status(400).send({
          status: false,
          message: error.message,
          data: [],
        });
      }
      const {id} = value;
      const user = await UserServices.getUserByEmail(req.user?.email as string);
      if (user.data.length === 0) {
        return res.status(400).send({
          status: false,
          message: "User not register with entered email",
          data: [],
        });
      }
      const userId = user.data[0]?.id;
      const product:Product[] = await ProductServices.getProductById(id);
      if(product.length<=0){
        fs.unlinkSync(req.file?.path as PathLike )
          return res.status(404).send({
          status: false,
          message: "Wrong Product Id",
          data: [],
        });
      }
      if(req.body.type=='image' || req.body.type == 'video'){
        // logic
        // req.file?.path
        const type = req.body.type;
        const path = req.file?.path as PathLike;
        await ProductServices.addAssetPath({type , path},id ,userId );
        const product:Product[] = await ProductServices.getProductById(id);
        return res.status(200).send({
          status:true,
          message:"Asset update sucessfully",
          data:product
        })
        
      }else{
        fs.unlinkSync(req.file?.path as PathLike )
        return res.status(400).send({
          status:false,
          messsage:"type is required in field key with value imagegetUserByEmail or video",
          data:[]
        })
      } 
    } catch (error: any) {
      return res.status(500).send({
        status: false,
        message: "Server error at upload product asset",
        data: [error],
      });
    }
  },
};

export default productControllers;
