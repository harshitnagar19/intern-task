import productRoute from "./productRoutes";
import userRoute from "./userRoutes";
import express from "express";
const app = express();

const routes = express.Router();
routes.use("/user", userRoute);
routes.use("/product", productRoute);

export default routes;
