import { Dialog } from "primereact/dialog";
import { useState, useEffect, useRef , type Dispatch, type SetStateAction } from "react";
import "./uploadasset.scss";
import { RadioButton } from "primereact/radiobutton";
// import defaultimage from "../../../asset/default-image.png";
// import defaultVideo from "../../../asset/default-video.mp4";
import imagePlaceHolderError from "../../../asset/uploadImageErrorPlaceholder.svg";
import videoPlaceholderError from "../../../asset/video-error-placeholder.mp4";
import { Button } from "primereact/button";
import { notifyError, notifySuccess } from "../../../reuse/toast/tostify";
import axios from "axios";


type AssetType = "image" | "video";
interface Product {
  id: number;
  name: string;
  category: "Lunch" | "BreakFast" | "Dinner" | string;
  description: string;
  price: number;
  taste_type:
    | "sweet"
    | "salty"
    | "spicy"
    | "sour"
    | "bitter"
    | "umami"
    | string;
  quantity_in_stock: number;
  asset?: { type: "image" | "video"; path: string };
  expiry: string;
  is_active: boolean;
}
const UploadAsset = ({
  productID,
  uploadVisible,
  setUploadVisible,
  asset,
  setProducts,
}: {
  productID: number;
  uploadVisible: boolean;
  setUploadVisible: Dispatch<SetStateAction<boolean>>;
  asset?: string;
  setProducts: Dispatch<SetStateAction<Product[]>>;
}) => {
  const URI = import.meta.env.VITE_API_URL;
  const [type, setType] = useState<AssetType>("image");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  // const [previewImage, setPreviewImage] = useState(defaultimage);
  // const [previewVideo, setPreviewVideo] = useState(defaultVideo);
   const [previewImage, setPreviewImage] = useState<string|null>(null);
  const [previewVideo, setPreviewVideo] = useState<string|null>(null);

const imageInputRef = useRef<HTMLInputElement | null>(null);
const videoInputRef = useRef<HTMLInputElement | null>(null);
  const handleUpload = async () => {
    if (!selectedFile) {
      notifyError("Please select a file before uploading");
      return;
    }
    if (selectedFile.size > 1 * 1024 * 1024) {
      notifyError("File size must be less than 1MB");
      return;
    }
    if (type === "image" && !selectedFile.type.startsWith("image/")) {
      notifyError("Please upload a valid image file");
      return;
    }
    if (type === "video" && !selectedFile.type.startsWith("video/")) {
      notifyError("Please upload a valid video file");
      return;
    }
    // if (type == "image") {
    try {
      const formData = new FormData();
      formData.append("type", type);
      formData.append("product", selectedFile);
      const response = await axios.patch(
        `${URI}/product/upload-product-assest/${productID}`,
        formData,
        { headers: { 
           token: localStorage.getItem("token"),
          "Content-Type": "multipart/form-data"
         } },
      );
      if (response.data.status) {
        setProducts((prev) => {
          return prev.map((product: Product) => {
            let temp = response.data.data[0].asset;
            // console.log(
            //   "response.data.data=========>",
            //   response.data.data[0].asset,
            // );
            return product.id == response.data.data[0].id
              ? { ...product, asset: temp }
              : product;
          });
        });
        notifySuccess(response.data.message);

        setUploadVisible(false);
      } else {
        notifyError(response.data.message);
      }
      console.log(response);
    } catch (err: any) {
      console.log(err);
      notifyError(`${err.response.data.message || err.message} `);
    }
  };

  useEffect(() => {
    if (asset) {
      const parseasset = JSON.parse(asset);
      console.log("asset type ------> ", parseasset.type);
      setType(parseasset.type);
      if (parseasset.type === "image") {
        setPreviewImage(`${URI}/${parseasset.path}`);
        // setPreviewVideo(defaultVideo);
        setPreviewVideo(null);
      } else {
        setPreviewVideo(`${URI}/${parseasset.path}`);
        // setPreviewImage(defaultimage);
        setPreviewImage(null);
      }
    } else {
      // Reset to defaults if no asset
      setType("image");
      // setPreviewImage(defaultimage);
      // setPreviewVideo(defaultVideo);
      setPreviewImage(null);
      setPreviewVideo(null);
    }
  }, [asset]);

  return (
    <Dialog
      resizable={false}
      draggable={false}
      focusOnShow={false}
      visible={uploadVisible}
      style={{ width: "600px" }}
      onHide={() => {
        if (!uploadVisible) return;
        // setPreviewImage(defaultimage);
        // setPreviewVideo(defaultVideo);
        setPreviewImage(null);
        setPreviewVideo(null);
        setSelectedFile(null);
        setUploadVisible(false);
      }}
      header="Upload Asset"
      className="upload-dialog"
    >
      <div
        className="upload-asset-container"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="asset-type">
          <div
            className={`type-option`}
          >
            <RadioButton
              value="image"
              onChange={(e) => {
                setType(e.value);
                // video ko reset karna hai
                if (asset) {
                  const parseAsset = JSON.parse(asset);
                  if (parseAsset.type == "video") {
                    setPreviewVideo(`${URI}/${parseAsset.path}`);
                  } else {
                    // setPreviewVideo(defaultVideo);
                    setPreviewVideo(null);
                  }
                } else {
                  // setPreviewVideo(defaultVideo);
                  setPreviewVideo(null);
                }
                setSelectedFile(null);
                if(videoInputRef.current){
                  videoInputRef.current.value = "";
                }
              }}
              checked={type === "image"}
            />
            <span>Image</span>
          </div>
          <div
            className={`type-option`}
          >
            <RadioButton
              value="video"
              onChange={(e) => {
                setType(e.value);
                // image ko clear karna  hai
                if (asset) {
                  const parseAsset = JSON.parse(asset);
                  if (parseAsset.type == "image") {
                    setPreviewImage(`${URI}/${parseAsset.path}`);
                  } else {
                    // setPreviewImage(defaultimage);
                    setPreviewImage(null);
                  }
                } else {
                  // setPreviewImage(defaultimage);
                  setPreviewImage(null);
                }
                if(imageInputRef.current){
                  imageInputRef.current.value = "";
                }
                setSelectedFile(null);
              }}
              checked={type === "video"}
            />
            <span>Video</span>
          </div>
        </div>

        {/* image container */}
        {type === "image" ? (
          <div className="asset-container">
            <div className="preview-wrapper">
              <div className="preview-box">
                {previewImage?
                          <img
                    src={previewImage}
                    onError={(e) => {
                      e.currentTarget.src = imagePlaceHolderError;
                    }}
                    className="preview-image"
                  />
                  :
                  <div className="image-icon">
                    <i className="fa fa-picture-o icon" aria-hidden="true"></i>
                  </div>
                }
              </div>
            </div>

            <div className="upload-controls">
              <label htmlFor="image" className="upload-label">
                <i className="pi pi-upload"></i>
                <span>Choose Image</span>
              </label>
              <input
              ref={imageInputRef}
                id="image"
                type="file"
                accept="image/*"
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) {
                    return;
                  }
                  setSelectedFile(file);
                  setPreviewImage(URL.createObjectURL(file));
                }}
              />
              <span className="file-limit">Maximum size: 1MB</span>
            </div>
          </div>
        ) : (
          // video
          <div className="asset-container">
            <div className="preview-wrapper">
              <div className="preview-box">
               { previewVideo? <video
                  src={previewVideo}
                  onError={(e) => {
                    e.currentTarget.src = videoPlaceholderError;
                  }}
                  autoPlay={true}
                  className="preview-video"
                ></video>:
                <div className="image-icon">
                  <i className="fa fa-video-camera icon" aria-hidden="true"></i>
                </div>
                }
              </div>
            </div>

            <div className="upload-controls">
              <label htmlFor="video" className="upload-label">
                <i className="pi pi-upload"></i>
                <span>Choose Video</span>
              </label>
              <input
              ref={videoInputRef}
                id="video"
                type="file"
                accept="video/*"
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) {
                    return;
                  }
                  setSelectedFile(file);
                  setPreviewVideo(URL.createObjectURL(file));
                }}
              />
              <span className="file-limit">Maximum size: 1MB</span>
            </div>
          </div>
        )}

       
      </div>
       <div className="action-buttons">
          <Button
            label="Clear"
            // outlined
            className="clear-btn"
            onClick={() => {
              if (asset) {
                const assetParse = JSON.parse(asset);
                if (assetParse.type == "image") {
                  setPreviewImage(`${URI}/${assetParse.path}`);
                  // setPreviewVideo(defaultVideo);
                  setPreviewVideo(null);
                } else {
                  setPreviewVideo(`${URI}/${assetParse.path}`);
                  // setPreviewImage(defaultimage);
                  setPreviewImage(null);
                }
              } else {
                // setPreviewImage(defaultimage);
                // setPreviewVideo(defaultVideo);
                setPreviewImage(null);
                setPreviewVideo(null);
              }
              setSelectedFile(null);

              if (type === "image" && imageInputRef.current) {
                imageInputRef.current.value = "";
              }
              if (type === "video" && videoInputRef.current) {
                videoInputRef.current.value = "";
              }
            }}
          />
          <Button
            label="Upload"
            className="upload-btn"
            onClick={() => {
              handleUpload();
            }}
          />
        </div>
    </Dialog>
  );
};

export default UploadAsset;
