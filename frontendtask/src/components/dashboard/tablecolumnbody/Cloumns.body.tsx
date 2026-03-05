// stock column body
import { Tooltip } from "primereact/tooltip";
import "../dashboard.scss";
import { useEffect, useRef, useState } from "react";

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
  expiry: string;
  is_active: boolean;
}

const formatStockNumber = (num: number): string => {
  if (num < 1000) return num.toString();

  if (num < 100_000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }

  if (num < 1_000_000) {
    return (num / 100_000).toFixed(1).replace(/\.0$/, "") + "L";
  }

  if (num < 1_000_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }

  if (num < 1_000_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  }

  return (num / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "") + "T";
};

export const stockBodyTemplate = (rowData: Product) => {
  const stock = rowData.quantity_in_stock;

  return (
    <span
      className={`stock ${
        stock < 50 ? "bg-blue" : "bg-red"
      } ${rowData.is_active ? "" : "stock-fade"}`}
      title={stock.toString()}   // hover pe actual value
    >
      {formatStockNumber(stock)}
    </span>
  );
};

export const descriptionBodyTemplate = (rowData: Product) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    console.log(el.scrollHeight > el.clientHeight)
    setIsTruncated(el.scrollHeight > el.clientHeight);
  }, [rowData]);

  return (
    <>
    {isTruncated && (
        <Tooltip
        target=".desc-tooltip"
        className="custom-tooltip"
        content={rowData.description}
      />
      )}
      
      <div
        className="desc-tooltip description-body"
        id="desc"
        data-pr-tooltip={rowData.description}
        data-pr-position="top"
         ref={textRef}
      >
        {rowData.description}
      </div>
    </>
  );
};

export const categoryBody = (rowData: Product) => {
  const category = rowData.category;
  return category == "BreakFast" ? (
    <span
      className={`category-break category ${rowData.is_active ? "" : "category-fade-break"} `}
    >
      {category}
    </span>
  ) : category == "Lunch" ? (
    <span
      className={`category-lunch category ${rowData.is_active ? "" : "category-fade-lunch"}`}
    >
      {category}
    </span>
  ) : (
    <span
      className={`category-dinner category ${rowData.is_active ? "" : "category-fade-dinner"}`}
    >
      {category}
    </span>
  );
};
