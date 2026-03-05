import { Server } from "socket.io";

let io: Server;
let userid:number;
export const initSocket = (httpServer: any) => {
  io = new Server(httpServer, {
    cors: {
      origin: "*",
      credentials:true
    },
  });

  io.on("connection", (socket) => {
    
   
    const userId = socket.handshake.auth.userId;
    userid = userId
    if(!userId){
        socket.disconnect()
    }
    // socket.join(`user_${userId}`);
    // socket.join(`user_${userId}`);
    // socket.join("product_watchers");
    console.log("User connected:",`user_${userId}` );
  });
  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};
export const getUserId = () => {
  if (!userid) {
    throw new Error("Socket.io not initialized");
  }
  return userid;
};
