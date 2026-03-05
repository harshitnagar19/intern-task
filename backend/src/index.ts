import express from "express";
import cors from "cors";
import {connectDB} from "./config/db";
import bodyParser from "body-parser";
import routes from "./Routes";
import readAppConfig from "./utils/app.configRead/readAppConfig";
import { createServer } from "node:http";
import {Server} from "socket.io";
import { initSocket } from "./utils/socket/socket";
import { multerErrorHandler } from "./utils/multerErrorHandle/multerErrorHandler";


const app = express();
const socketServer = createServer(app);
const io = initSocket(socketServer)
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));


// Routes
app.use("/",routes)
app.use('/public/uploads', express.static('public/uploads'));



app.use(multerErrorHandler)
const fileData = readAppConfig();
const {server} = fileData;
const PORT = server.port || 3000;
connectDB().then(() => {
  socketServer.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}`);
  });
});