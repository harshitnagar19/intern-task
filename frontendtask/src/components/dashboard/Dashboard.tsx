import { useContext, useEffect, useRef, useState } from "react";
import "./dashboard.scss";
import { useNavigate } from "react-router-dom";
import { routes } from "../../utils/routes";
import axios from "axios";
import { notifyError, notifySuccess } from "../../reuse/toast/tostify";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import {
  categoryBody,
  stockBodyTemplate,
} from "./tablecolumnbody/Cloumns.body";
import ShowDataInDialog from "./productdetail/ShowDataInDialog";
import OperationBody from "./tablecolumnbody/OperationBody";
import { InputSwitch } from "primereact/inputswitch";
import SearchProduct from "./SearchProduct";
import DashboardTableSkeleton from "../../reuse/skeletons/DashboardTableSkeleton";
import SpinnerLoader from "../../reuse/skeletons/SpinnerLoader";
import { DescriptionBody } from "./tablecolumnbody/DescriptionBody";
import { NameBody } from "./tablecolumnbody/NameBody";
import { Button } from "primereact/button";
import { OverlayPanel } from "primereact/overlaypanel";
import { Slider, type SliderChangeEvent } from "primereact/slider";
import { Calendar } from "primereact/calendar";
import { MyContext } from "../../App";
import inactiveicon from "../../asset/foodInactive.jpg";
import activeicon from "../../asset/foodactive.png";
import UploadAsset from "./uploadasset/UploadAsset";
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

interface ProductApiResponse {
  data: Product[];
  count: number;
}
const Dashboard = () => {
  const { socket } = useContext(MyContext);
  const navigate = useNavigate();
  const URL = import.meta.env.VITE_API_URL;
  const tableHeightToMinus = 195;
  // States--------------------------------->
  const [limit] = useState<number>(15);
  const [page, setPage] = useState<number>(1);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [sort, setSort] = useState<"ASC" | "DESC">("DESC");
  const [sortBy, setSortBy] = useState<"name" | "price" | string>("");
  const [search, setSearch] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState<boolean>(true);
  const [pageLoading, setPageLoading] = useState<boolean>(false);

  const [hasMore, setHasMore] = useState<boolean>(true);
  const [visible, setVisible] = useState<boolean>(false);
  const [uploadVisible, setUploadVisible] = useState(false);

  const filterop = useRef<OverlayPanel>(null);
  const [rowData, setRowData] = useState({});
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const isFirstRender = useRef(true);

  const [tableHeight, setTableHeight] = useState(
    window.innerHeight - tableHeightToMinus,
  );
  // Filter states
  const defaultPriceRange = [1, 1000];
  const defaultStockRange = [1, 1000];
  const defaultDate = null;
  const [priceValue, setPriceValue] = useState(defaultPriceRange);
  const [stockValue, setStockValue] = useState(defaultStockRange);
  const [dates, setDates] = useState(defaultDate);
  const [filterClearBtn, setFilterClearBtn] = useState(false);
  const [applyFilerBtn, setApplyFilerBtn] = useState(true);
  const [isApplyFilterButtonClicked, setIsApplyFilterButtonClicked] =
    useState<boolean>(false);
  const [activeStatusCount, setActiveStatusCount] = useState<{
    activeCount: number;
    inActiveCount: number;
  }>({ activeCount: 0, inActiveCount: 0 });
  let filter: any = {};
  // Handle Functions------------------------------------->
  const applyFilter = () => {
    // Price
    if (priceValue[0] !== 1 || priceValue[1] !== 1000) {
      filter.filterType = "price";
      filter.min = priceValue[0];
      filter.max = priceValue[1];
    }

    // Stock
    if (stockValue[0] !== 1 || stockValue[1] !== 1000) {
      filter.filterType = "quantity_in_stock";
      filter.min = stockValue[0];
      filter.max = stockValue[1];
    }

    // Expiry
    let startDate = null;
    let endDate = null;
    if (dates && Array.isArray(dates) && dates[0] && dates[1]) {
      filter.filterType = "expiry";
      startDate = formatDate(dates[0]);
      endDate = formatDate(dates[1]);
    }

    // Build query string
    let query = ``;
    if (filter.filterType) {
      if (filter.filterType == "expiry") {
        query = `&filterType=expiry&min=${startDate}&max=${endDate}`;
      } else {
        query += `&filterType=${filter.filterType}&min=${filter.min}&max=${filter.max}`;
      }
    }

    // console.log("filter----->", filter);

    // console.log("page----->", page);
    filterop.current?.hide(); // close overlay
    return query;
  };
  const formatDate = (date: Date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };
  const handleIsActiveChange = async (rowData: Product) => {
    try {
      setInitialLoading(true);
      const res = await axios.post(
        `${URL}/product/change-active-status`,
        {
          id: rowData.id,
          status: !rowData.is_active,
          socketId: socket?.id,
        },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        },
      );
      let result = res.data.data;
      setActiveStatusCount((prev) => {
        return {
          ...prev,
          activeCount: result[0].activeCount,
          inActiveCount: result[0].inActiveCount,
        };
      });
      // console.log(result[0].activeCount)
      // console.log(result[0].inActiveCount)
      console.log("result--------------->", result);

      setProducts((prev) =>
        prev.map((product: Product) =>
          product.id === rowData.id
            ? { ...product, is_active: !!result[0].is_active }
            : product,
        ),
      );
    } catch (err: any) {
      notifyError(err?.response?.data?.message || "Error to update status");
    } finally {
      setTimeout(() => {
        setInitialLoading(false);
      }, 500);
    }
  };

  const getProductsHandle = async (
    pageNo: number,
    sortOrder?: string,
    isFilterClear?: boolean,
    isApplyFilter?: boolean,
    // isApplyFilterButtonClicked:boolean =false
  ) => {
    if (loading || (!hasMore && page !== 1)) return;

    try {
      if (pageNo === 1) {
        setInitialLoading(true);
      } else {
        setPageLoading(true);
      }
      let res = null;
      let customQuery;
      console.log(isApplyFilterButtonClicked);
      if (isFilterClear) {
      } else {
        if (isApplyFilterButtonClicked || isApplyFilter) {
          customQuery = applyFilter();
        }
      }

      if (customQuery) {
        // setPage(1);
        // setProducts([]);
        if (sortBy.length) {
          res = await axios.get(
            `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sortOrder ? sortOrder : sort}&sortBy=${sortBy}&search=${search} ${customQuery}`,
          );
        } else {
          res = await axios.get(
            `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sortOrder ? sortOrder : sort}&search=${search} ${customQuery}`,
          );
        }
        setFilterClearBtn(true);
      } else {
        if (sortBy.length) {
          res = await axios.get(
            `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sortOrder ? sortOrder : sort}&sortBy=${sortBy}&search=${search}`,
          );
        } else {
          res = await axios.get(
            `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sortOrder ? sortOrder : sort}&search=${search}`,
          );
        }
      }

      let result = res.data.data;
      console.log("result", res.data);
      setActiveStatusCount((prev) => {
        return {
          ...prev,
          activeCount: res.data.activeCount,
          inActiveCount: res.data.inActiveCount,
        };
      });
      setTotalRecords(res?.data?.count || 0);
      if (result.length + (products?.length && page !== 1) >= res.data.count) {
        setHasMore(false); // no more data
      }

      // parse expiry to locale
      result = result.map((ele: any, index: number) => {
        const date = new Date(ele.expiry);
        return {
          ...ele,
          expiry: date.toLocaleDateString("en-GB"),
        };
      });

      if (pageNo === 1) {
        setProducts(result);
      } else {
        setProducts((prev) => [...prev, ...result]);
      }
    } catch (err: any) {
      notifyError(err?.response?.data?.message || "Error while fetch products");
    } finally {
      setInitialLoading(false);
      setPageLoading(false);
    }
  };

  const handleSort = (field: "name" | "price") => {
    // e.stopPropagation(); // Prevent row click
    if (field == sortBy) {
      const newSort = sort === "ASC" ? "DESC" : "ASC";
      setSort(newSort);
      // setProducts([]);
      setPage(1);
    } else {
      setSortBy(field);
      setSort("DESC");
      // setProducts([]);
      setPage(1);
    }
  };

  const onTableScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const isBottomReached =
      target.scrollTop + target.clientHeight >= target.scrollHeight - 20;
    // console.log("ontablescroll run ----");
    // console.log("hasMore", hasMore);
    const hasMoreData = page * limit < totalRecords;
    if (isBottomReached && hasMoreData && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
    }
  };

  // for delete ----> to fetc next product after delete
  const fetchNextProduct = async () => {
    try {
      const pageNo = Math.ceil(products.length / limit);
      let res;
      if (sortBy.length) {
        res = await axios.get<ProductApiResponse>(
          `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sort}&sortBy=${sortBy}&search=${search}`,
        );
      } else {
        res = await axios.get<ProductApiResponse>(
          `${URL}/product/get-all-products?limit=${limit}&page=${pageNo}&sort=${sort}&search=${search}`,
        );
      }

      if (res.data.data.length > 0) {
        // Parse expiry dates
        const result: Product[] = res.data.data.map((ele) => ({
          ...ele,
          expiry: new Date(ele.expiry).toLocaleDateString("en-GB"),
        }));

        // Filter out duplicates - jo products me already exist karte hain
        const newProducts = result.filter(
          (newItem) =>
            !products.some(
              (existingProduct) => existingProduct.id === newItem.id,
            ),
        );

        // Add only new products
        if (newProducts.length > 0) {
          setProducts((prev) => [...prev, ...newProducts]);
        }

        // Check if more data available
        if (products.length + newProducts.length >= res.data.count) {
          setHasMore(false);
        }
      }
      // else {
      //   setHasMore(false);
      // }
    } catch (err: any) {
      console.error("Error fetching next product:", err);
    }
  };

  const handleDeleteFromTable = (id: number) => {
    setDeletingId(id);

    // Animation ke saath remove
    setTimeout(() => {
      setProducts((prev) => prev.filter((p: any) => p.id !== id));
      setDeletingId(null);

      // Fetch replacement product
      fetchNextProduct();
    }, 300);
  };

  const isActiveBody = (rowData: Product) => {
    return (
      <InputSwitch
        className="w-small"
        checked={rowData.is_active ? true : false}
        onChange={(e) => {
          handleIsActiveChange(rowData);
        }}
      />
    );
  };

  // Effects -------------------------------------------------->
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate(routes.Login);
    }

    const handleResize = () => {
      setTableHeight(window.innerHeight - tableHeightToMinus);
    };

    handleResize(); // initial

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);

    // getProductsHandle(1);
  }, []);

  useEffect(() => {
    if (page != 1) {
      getProductsHandle(page);
    }
  }, [page]);

  useEffect(() => {
    // const temp = applyFilter();

    getProductsHandle(page);
  }, [sort, sortBy]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (search.length < 0 && search.length > 0) return;
    const timer = setTimeout(() => {
      getProductsHandle(1); // hamesha page 1 se search
      setPage(1);
    }, 500); // debounce time

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const tableBody = document.querySelector<HTMLDivElement>(
      ".p-datatable-wrapper",
    );
    if (tableBody)
      tableBody.addEventListener("scroll", (e: any) => {
        onTableScroll(e);
      });
  }, [products]);

  useEffect(() => {
    if (!socket) return;

    socket.on("product_status_changed", (data) => {
      // console.log("socket runs------>");
      setActiveStatusCount((prev) => {
        return {
          ...prev,
          activeCount: data.activeCount,
          inActiveCount: data.inActiveCount,
        };
      });

      setProducts((prev) => {
        return prev.map((product: Product) => {
          if (product.id == data.productId) {
            return { ...product, is_active: data.status };
          } else {
            return product;
          }
        });
      });
      const updatedProduct = products.find((p) => p.id === data.productId);

      const productName = updatedProduct?.name || "Product";

      notifySuccess(data.message);
    });

    socket.on("product_delete", (data) => {
      setDeletingId(data.productId);

      // Animation ke saath remove
      setTimeout(() => {
        let removed = false;
        setProducts((prev) => {
          const exists = prev.some((p: any) => p.id === data.productId);
          if (!exists) return prev; // nothing removed
          removed = true;
          return prev.filter((p: any) => p.id !== data.productId);
        });

        setDeletingId(null);
        if (removed) {
          fetchNextProduct();
        }
      }, 300);
      notifySuccess(data.message);
    });

    socket.on("delete-product-ststus-count", (data) => {
      if (!!data.status) {
        setActiveStatusCount((prev) => {
          return {
            ...prev,
            activeCount: prev.activeCount - 1,
          };
        });
      } else {
        setActiveStatusCount((prev) => {
          return {
            ...prev,
            inActiveCount: prev.inActiveCount - 1,
          };
        });
      }
    });

    return () => {
      socket.off("product_status_changed");
    };
  }, [socket]);

  // Component return ------------------------------->
  return (
    <div className="card pt-7">
      {/* card that open on row click */}
      <ShowDataInDialog
        visible={visible}
        setVisible={setVisible}
        rowData={rowData}
      />
      {/* DashBoard Headings */}
      <div className="heading-wrapper">
        <div className="flex gap-5 heading-left">
          <h1 className="">Meals</h1>
          {/* active in active count */}

          <div className="status-parent">
            <div className="status-card active">
              <div className="status-icon">
                <img src={activeicon} alt="" />
                {/* <i className="pi pi-check-circle"></i> */}
              </div>
              <div className="status-info">
                <p className="count">{activeStatusCount.activeCount || 0}</p>
                <p className="label">Active</p>
              </div>
            </div>

            <div className="status-card inactive">
              <div className="status-icon">
                <img src={inactiveicon} alt="" />
                {/* <i className="pi pi-times-circle"></i> */}
              </div>
              <div className="status-info">
                <p className="count">{activeStatusCount.inActiveCount || 0}</p>
                <p className="label">Inactive</p>
              </div>
            </div>
          </div>
        </div>

        <div className=" search-wrapper">
          <i className="search-icon fa fa-search" aria-hidden="true"></i>
          <SearchProduct
            search={search}
            setSearch={setSearch}
            getProductsHandle={getProductsHandle}
            setPage={setPage}
            setProducts={setProducts}
            setHasMore={setHasMore}
          />
          {search && (
            <i
              className="cross-icon pi pi-times"
              aria-hidden="true"
              onClick={() => {
                setSearch("");
              }}
            ></i>
          )}
        </div>

        {/* filter start */}
        <div className="flex meal-filter-wrapper">
          {/* filter */}
          <Button
            label={
              filterClearBtn ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: "8px",
                      height: "8px",
                      backgroundColor: "#22c55e",
                      borderRadius: "50%",
                      marginRight: "6px",
                      verticalAlign: "middle",
                    }}
                  />
                  Filter
                </>
              ) : (
                "Filter"
              )
            }
            className="filter-btn"
            icon="pi pi-filter"
            onClick={(e) => filterop.current?.toggle(e)}
            // autoFocus={false}
          ></Button>
          <OverlayPanel
            ref={filterop}
            className="filter-box-parent shadow-lg rounded-lg"
          >
            <div className="filter-container">
              {/* Price Slider */}
              <div>
                <h3 className="filter-title">Price</h3>
                <Slider
                  value={priceValue}
                  onChange={(e) => {
                    setDates(defaultDate);
                    setStockValue(defaultStockRange);
                    setPriceValue(e.value);
                  }}
                  className="price-slider"
                  range
                  min={1}
                  max={1000}
                />
                <div className="price-labels">
                  <span>₹{priceValue[0]}</span>
                  <span>₹{priceValue[1]}</span>
                </div>
              </div>

              {/* Stock Slider */}
              <div>
                <h3 className="filter-title">Stocks</h3>
                <Slider
                  value={stockValue}
                  onChange={(e: SliderChangeEvent) => {
                    setDates(defaultDate);
                    setPriceValue(defaultPriceRange);
                    setStockValue(e.value);
                  }}
                  className="price-slider"
                  range
                  min={1}
                  max={1000}
                />
                <div className="price-labels">
                  <span>{stockValue[0]}</span>
                  <span>{stockValue[1]}</span>
                </div>
              </div>

              {/* Expiry Date Range */}
              <div>
                <h3 className="filter-title">Expiry</h3>
                <Calendar
                  value={dates}
                  onChange={(e) => {
                    setStockValue(defaultStockRange);
                    setPriceValue(defaultPriceRange);
                    setDates(e.value);
                  }}
                  selectionMode="range"
                  readOnlyInput
                  hideOnRangeSelection
                />
              </div>
              <div>
                <button
                  className={`clear-btn ${filterClearBtn ? "cancle-enable" : "cancle-disable"}`}
                  disabled={filterClearBtn ? false : true}
                  onClick={() => {
                    setDates(defaultDate);
                    setStockValue(defaultStockRange);
                    setPriceValue(defaultPriceRange);
                    setFilterClearBtn(false);

                    setTimeout(() => {
                      getProductsHandle(1, sort, true);
                    }, 0);
                    setPage(1);
                  }}
                >
                  Clear
                </button>
                <button
                  className={`apply-btn `}
                  // disabled={applyFilerBtn?true:false}
                  onClick={async () => {
                    const temp = applyFilter();
                    if (!temp) {
                      setIsApplyFilterButtonClicked(false);
                      setFilterClearBtn(false);
                    }
                    // tableWrapperRef.current?.scrollTo({
                    //   top: 0,
                    //   behavior: "smooth",
                    // });
                    //  setTimeout(() => {
                    getProductsHandle(1, sort, false, true);
                    // }, 0);
                    setIsApplyFilterButtonClicked(true);
                    // console.log("TABLE WRAPEER REF ------>",tableWrapperRef.current)

                    setPage(1);
                    // setProducts([]);

                    // }
                  }}
                >
                  Apply
                </button>
              </div>
            </div>
          </OverlayPanel>
        </div>
        {/* filter end */}
      </div>

      {/* table */}
      <div
        className="card mt7  table-wrapper table-container"
        onScroll={onTableScroll}
      >
        {/* {initialLoading ? (
          <DashboardTableSkeleton limit={limit} />
        ) : ( */}
        <DataTable
          value={products}
          scrollable
          onRowClick={(e) => {
            setRowData(e.data);
            setVisible(true);
          }}
          className="products-table"
          rowClassName={(rowData) => {
            let className = "";
            // console.log("rowData----->", rowData);
            if (rowData.id === deletingId) {
              className += "row-deleting ";
            }

            // Inactive row fade
            if (!rowData.is_active) {
              className += "row-inactive";
            }

            return className.trim();
          }}
          emptyMessage={() => (loading ? "" : "No Records Found")}
        >
          {/* name */}
          <Column
            field="name"
            className="table-name-column"
            body={(rowData) => <NameBody name={rowData.name} />}
            header={
              <div
                className="sortable-header name-col-header"
                onClick={() => handleSort("name")}
                style={{ cursor: "pointer" }}
              >
                Name
                {"  "}{" "}
                <i
                  className={`sort-icon pi ${
                    sortBy === "name"
                      ? sort === "ASC"
                        ? "pi-sort-amount-up"
                        : "pi-sort-amount-down"
                      : "pi-sort-alt"
                  }`}
                />{" "}
              </div>
            }
          />

          {/* category */}
          <Column
            field="category"
            header="Category"
            className="category-col"
            body={categoryBody}
          />

          {/* description */}
          <Column
            field="description"
            header="Description"
            className="description-col"
            body={(rowData) => (
              <DescriptionBody description={rowData.description} />
            )}
          />

          {/* price */}
          <Column
            field="price"
            className="price-col"
            header={
              <div
                className="sortable-header"
                onClick={() => handleSort("price")}
                style={{ cursor: "pointer" }}
              >
                Price
                {"  "}{" "}
                <i
                  className={`sort-icon pi ${
                    sortBy === "price"
                      ? sort === "ASC"
                        ? "pi-sort-amount-up"
                        : "pi-sort-amount-down"
                      : "pi-sort-alt"
                  }`}
                />{" "}
              </div>
            }
          />

          {/* taste type */}
          <Column
            field="taste_type"
            header="Taste Type"
            className="taste-type-col"
          />

          {/* quantity_in_stock */}
          <Column
            field="quantity_in_stock"
            header="Stocks"
            className="stock-col"
            body={stockBodyTemplate}
          />

          <Column field="expiry" header="Expiry" className="expiry-col" />
          <Column
            field="is_active"
            header="Active"
            className="active-col"
            body={isActiveBody}
          />
          <Column
            field=""
            header="Action"
            className="action-col"
            body={(rowData) => (
              <OperationBody
                rowData={rowData}
                onDeleteSuccess={handleDeleteFromTable}
                socketId={socket?.id}
                setVisible={setVisible}
                setRowData={setRowData}
                uploadVisible={uploadVisible}
                setUploadVisible={setUploadVisible}
                
              />
              
            )}
          />
        </DataTable>
        {/* )} */}

        {initialLoading && (
          <div className="table-skeleton-overlay">
            <DashboardTableSkeleton limit={limit} />
          </div>
        )}
      </div>
      {uploadVisible && ( 
        <UploadAsset
          uploadVisible={uploadVisible}
          setUploadVisible={setUploadVisible}
          asset={rowData.asset}
          productID={rowData.id}
          setProducts={setProducts}
        />
      )}
      {pageLoading && (
        <div className="spinner-wrapper">
          <SpinnerLoader />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
