import axios from "axios";
import React, { useRef, useState } from "react";
import { notifyError } from "../../../reuse/toast/tostify";
import { OverlayPanel } from "primereact/overlaypanel";
import "../dashboard.scss";
import UploadAsset from "../uploadasset/UploadAsset";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  taste_type: string;
  quantity_in_stock: number;
  expiry: string;
  is_active: boolean;
  asset?: { type: "image" | "video"; path: string };
}
interface Props {
  rowData: Product;
  onDeleteSuccess: (id: number) => void;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  setRowData: any;
  socketId: string | undefined;
  uploadVisible:boolean;
  setUploadVisible:React.Dispatch<React.SetStateAction<boolean>>;
}
const OperationBody = ({
  rowData,
  onDeleteSuccess,
  setVisible,
  setRowData,
  socketId,
  uploadVisible,
  setUploadVisible
}: Props) => {
  const op = useRef<OverlayPanel>(null);
  const URL = import.meta.env.VITE_API_URL;
  const iconRef = useRef(null);
  const [openDialogPosition, setOpenDialogPosition] = useState(false);

  const handleDelete = async () => {
    try {
      await axios.delete(`${URL}/product/delete-product/${rowData.id}`, {
        headers: {
          "x-socket-id": socketId,
        },
      });

      onDeleteSuccess(rowData.id); //  remove from table
      op.current?.hide();
    } catch (err: any) {
      notifyError(
        err?.response?.data?.message || "Error while deleting product",
      );
    }
  };

  return (
        <div
        className="operation pl-5"
        onClick={(e: React.MouseEvent<HTMLDivElement>) => {
          // e.stopPropagation()
          if (iconRef) {
            // console.log("Icon:", iconRef);
            const rect = iconRef.current?.getBoundingClientRect();
            console.log("Bottom from viewport:", rect.bottom);
            setOpenDialogPosition(
              window.innerHeight - rect.bottom - 150 < 1 ? true : false,
            );
          }
          setRowData(rowData)
          e.preventDefault();
          op.current?.toggle(e);
        }}
      >
        <i ref={iconRef} className="fa fa-ellipsis-v" aria-hidden="true"></i>
        <OverlayPanel
          ref={op}
          appendTo={"self"}
          className={`${openDialogPosition ? "action-panel-top" : "action-panel"}`}
        >
          <div className="py-3 px-4">
            <div
              className=" operation pt-1"
              onClick={() => {
                setRowData(rowData);
                setVisible(true);
              }}
            >
              <p className="">View</p>
              <i className="fa fa-eye" aria-hidden="true"></i>
            </div>
            <div
              className="operation gap-1  pt-4 delete-btn"
              onClick={handleDelete}
            >
              <p>Delete</p>
              <i className="pi pi-trash " aria-hidden="true"></i>
            </div>
            <div
              className="operation gap-2  pt-4 upload-btn"
              onClick={() => {
                setUploadVisible(true);
              }}
            >
              <p>Uploads</p>
              <i className="fa fa-upload" aria-hidden="true"></i>
            </div>
          </div>
        </OverlayPanel>
        
      </div>

  );
};

export default OperationBody;
