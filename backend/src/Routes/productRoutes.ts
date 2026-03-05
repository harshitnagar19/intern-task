import  express  from "express";
import productControllers from "../Controllers/productControllers";
import { verifyToken } from "../middleware/verifyToken";
import { checkFileRequired, upload } from "../middleware/multer.middleware";

const productRoute = express.Router();


productRoute.get("/get-all-products",productControllers.getAllProducts);
productRoute.post("/change-active-status",verifyToken,productControllers.changeActiveStatus);
productRoute.delete("/delete-product/:id",productControllers.deleteProduct);
productRoute.patch("/upload-product-assest/:id", verifyToken,(req:any,res,next)=>{
    req.expectedFileField = "product";
    next();
},upload.single('product'),checkFileRequired ,productControllers.uploadProductAssest)

export default productRoute;