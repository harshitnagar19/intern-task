import { Card } from "primereact/card";
import { Dialog } from "primereact/dialog";
import "./showdataindialog.scss";
import Input from "../../../reuse/Input";

const ShowDataInDialog = ({ visible, setVisible, rowData }: any) => {
  console.log("image ", rowData.image_url);

  if (!rowData) return null;

  const {
    category,
    created_by,
    created_on,
    description,
    expiry,
    id,
    image_url,
    is_active,
    modified_by,
    modified_on,
    name,
    price,
    quantity_in_stock,
    taste_type,
  } = rowData;

  const date1 = new Date(created_on);
  const createdOnFormatted = date1.toLocaleDateString("en-GB");

  const date2 = new Date(modified_on);
  const modifiedOnFormatted = date2.toLocaleDateString("en-GB");

  const header = (
    <div className="flex start-wrapper header-wrapper">
      <div className="product-image-header">
        <img
          alt={"image...." }
          src={
            image_url ||
            "https://img.favpng.com/8/15/8/food-icon-png-favpng-VyqX6pkH7E0dFMQ2dyNdKfHnX.jpg"
          }
        />
      </div>
      <div className="basic-detail">
        <h2 className="product-title">{name}</h2>
        <p className="product-category">{category}</p>

        
          <p className="product-description">
            {description || "No description available for this product."}
          </p>
        <div>
          {/* <Input
          icon={<i className='pi pi-user' ></i>}
          placeholder={"Username"}
          name={"username"}
          type={"text"}
          maxWordLimit={20}
        /> */}
        </div>
      </div>
    </div>
  );

  const footer = (
    <div className="product-footer">
      <div className="footer-item">
        <span className="footer-label">Status:</span>
        <div className="status-parent">
          <p className={`status ${is_active ? "success" : "danger"} `}></p>    
          <p className="status-text" >{is_active ? "Active" : "Inactive"}</p>
        </div>
      </div>
      <div className="footer-item">
        <span className="footer-label">Expiry:</span>
        <span style={{ fontWeight: 500 }}>{expiry || "N/A"}</span>
      </div>
    </div>
  );

  return (
    <>
      {/* <style>{styles}</style> */}
      <Dialog     
        resizable={false}
        focusOnShow={false}
        draggable={false}
        header={name || "Product Details"}
        visible={visible}
        style={{ width: "40vw" }}
        blockScroll={true}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        className="product-dialog"
        breakpoints={{ "960px": "75vw", "641px": "95vw" }}
      >
        <Card header={header} footer={footer} className="product-card">
          <div className="product-info-grid">
            <div className="info-item">
              <span className="info-label">Price</span>
              <span className="info-value price-value">₹ {price}</span>
            </div>
            <div className="info-item">
              <span className="info-label">In Stock</span>
              <span className="info-value stock-value">
                {quantity_in_stock} units
              </span>
            </div>
            {taste_type && (
              <div className="info-item">
                <span className="info-label">Taste Type</span>
                <span className="info-value">{taste_type.toUpperCase()}</span>
              </div>
            )}
            <div className="info-item">
              <span className="info-label">Product ID</span>
              <span className="info-value" style={{ fontSize: "0.95rem" }}>
                #{id}
              </span>
            </div>
          </div>

          <div className="metadata-section">
            <div className="metadata-title">Product Information</div>
            <div className="metadata-item">
              <span className="metadata-label">Created By:</span>
              <span>{created_by || "Unknown"}</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">Created On:</span>
              <span>{createdOnFormatted || "N/A"}</span>
            </div>
            {modified_by && (
              <>
                <div className="metadata-item">
                  <span className="metadata-label">Modified By:</span>
                  <span>{modified_by}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">Modified On:</span>
                  <span>{modifiedOnFormatted}</span>
                </div>
              </>
            )}
            {/* </div> */}
          </div>
        </Card>
      </Dialog>
    </>
  );
};

export default ShowDataInDialog;
