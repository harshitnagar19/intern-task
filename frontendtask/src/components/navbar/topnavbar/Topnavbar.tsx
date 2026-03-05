import { Menubar } from "primereact/menubar";
import { Avatar } from "primereact/avatar";
import logo from "../../../asset/logo.png";
import hamburg from "../../../asset/hamburger.png";
import "./topnavbar.scss";
import { useContext, useRef } from "react";
import { MyContext } from "../../../App";
import { OverlayPanel } from "primereact/overlaypanel";
import { routes } from "../../../utils/routes";
import { useNavigate } from "react-router-dom";

export default function Topnavbar({ setvisiblehandle }: any) {
  const navigate = useNavigate();
  const {user} = useContext(MyContext);
  const op = useRef<any>(null);
  const start = (
    <div className="flex items-center">
      <img
        alt=""
        src={hamburg}
        height="20"
        className="mx-5 hamburg-icon sm:w-auto"
        onClick={() => setvisiblehandle()}
      />
      {/* <Button icon="pi pi-arrow-right " onClick={() => setvisiblehandle()} /> */}
      <div>
        <img
          alt="logo"
          src={logo}
          height="30"
          className=" my-2 sm:w-auto"
        ></img>
      </div>
    </div>
  );
  const end = (
    <div className="flex align-items-center gap-7 top-nav-end">
      <div
        className="cursor-pointer flex align-items-center gap-2"
        onClick={(e) => {
          op.current.toggle(e);
        }}
      >
        <Avatar
          image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
          shape="circle"
        />
        <p>{user?.userName || "unknown"}</p>
      </div>
      <OverlayPanel ref={op}>
        <div className="px-3 py-2 profile-pop-up">
          <div className="cursor-pointer flex gap-2">
            <p>Profile</p>
            <span className="pi pi-user"></span>
          </div>
          <div
            className=" cursor-pointer flex gap-2"
            onClick={() => {
              localStorage.removeItem("token");
              navigate(routes.Login);
            }}
          >
            <p>Logout</p>
            <span className="pi pi-sign-out"></span>
          </div>
        </div>
      </OverlayPanel>
    </div>
  );

  return (
    <div className="card top-nav-parent">
      <Menubar start={start} end={end} />
    </div>
  );
}
