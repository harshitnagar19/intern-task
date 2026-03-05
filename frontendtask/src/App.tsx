import { Outlet } from "react-router-dom";

import Topnavbar from "./components/navbar/topnavbar/Topnavbar";
import Sidenavbar from "./components/navbar/sidenavbar/Sidenavbar";
import { useEffect, useState, createContext } from "react";
import axios from "axios";
import { notifyError } from "./reuse/toast/tostify";
import "./app.scss";
import SpinnerLoader from "./reuse/skeletons/SpinnerLoader";
import socketConnect from "./utils/socket";
import { Socket } from "socket.io-client";

interface UserData {
  id?: number;
  userName?: string;
  email?: string;
  password?: string;
}
interface AppContextType {
  user: UserData | null;
  socket: Socket | null;
}

export const MyContext = createContext<AppContextType>({
  user: null,
  socket: null,
});

function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1100);
  const [userdata, setUserdata] = useState<UserData | null>(null);
  const [visible, setVisible] = useState<boolean>(true);
  const [appLoading, setAppLoading] = useState<boolean>(true);
  const URL = import.meta.env.VITE_API_URL;

  const getuserdata = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const res = await axios.get(`${URL}/user/user-detail`, {
          headers: { token },
        });
        // console.log(res.data.data[0].data[0]);
        setUserdata(res.data.data[0].data[0]);
      } catch (err: any) {
        notifyError(err?.response?.data?.message || "Error to fetch user detail");
      }
    }
  };

  useEffect(() => {
    

    const handleResize = () => {
      setIsMobile(window.innerWidth < 1100);
    };

    window.addEventListener("resize", handleResize);
    getuserdata();

    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1500);


    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, []);

  useEffect(()=>{ 
    if(userdata){
      const newSocket = socketConnect(userdata.id as number);
      setSocket(newSocket);
    }
  },[userdata])

  const setvisiblehandle = () => {
    setVisible(!visible);
  };

  const getMarginLeft = () => {
    if (!visible) return "0px";
    return isMobile ? "0px" : "280px";
  };

  if (appLoading) {
    return (
      <div className="app-load-loader">
        <SpinnerLoader/>
      </div>
    );
  }

  return (
    <>
      <MyContext.Provider value={{ user: userdata, socket }}>
        <Topnavbar setvisiblehandle={setvisiblehandle} />
        <Sidenavbar visible={visible} setvisiblehandle={setvisiblehandle} />
        <div className={`${visible && isMobile ? "outlet-bgcolor" : ""}`}>
          <div
            className={`p-4 ${visible && isMobile ? "outlet-bgcolor" : ""}`}
            style={{
              marginLeft: getMarginLeft(),
              transition: "margin-left 0.3s",
            }}
          >
            <Outlet />
          </div>
        </div>
      </MyContext.Provider>
    </>
  );
}

export default App;