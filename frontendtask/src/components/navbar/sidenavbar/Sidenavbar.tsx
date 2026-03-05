import { useState, useRef } from "react";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";
import { Avatar } from "primereact/avatar";
import { Ripple } from "primereact/ripple";
import { StyleClass } from "primereact/styleclass";
import "./sidenavbar.scss";
import { useContext } from "react";
import { MyContext } from "../../../App";
export default function Sidenavbar({ visible }: any) {
  const btnRef1 = useRef<any>(null);
  const {user} = useContext(MyContext);

  return (
    <Sidebar
      onHide={() => {}}
      visible={visible}
      modal={false}
      content={() => (
        <div className="min-h-screen flex relative lg:static surface-ground">
          <div
            id="app-sidebar-2"
            className="surface-section h-screen block flex-shrink-0 absolute lg:static left-0 top-0 z-1 border-right-1 surface-border select-none"
            style={{ width: "280px" }}
          >
            <div className="flex flex-column side-nav">
              <div className="flex align-items-center justify-content-between px-4 pt-3 flex-shrink-0"></div>
              <div className="overflow-y-auto">
                <ul className="list-none p-3 m-0">
                  <li>
                    <ul className="list-none p-0 m-0 overflow-hidden">
                      <li>
                        <a className="meal p-ripple flex align-items-center cursor-pointer pl-3 py-2  text-700  w-full">
                          <i
                            className="fa fa-cutlery mr-2"
                            aria-hidden="true"
                          ></i>

                          <span className="font-medium">Meals</span>
                          <Ripple />
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              <div className="mt-auto">
                <hr className="mb-3 mx-3 border-top-1 border-none surface-border" />
                <a className="m-3 flex align-items-center cursor-pointer p-3 gap-2 border-round text-700 hover:surface-100 transition-duration-150 transition-colors p-ripple">
                  <Avatar
                    image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                    shape="circle"
                  />
                  <span className="">
                    {user?.userName || "unknown"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    ></Sidebar>
  );
}
