import { io, Socket } from "socket.io-client";

const socketConnect = (userId: number) => {
  const socket: Socket = io("http://localhost:3000", {
    auth: {
      userId: userId,
    },
  });

  return socket;
};

export default socketConnect;
