import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Skeleton } from "primereact/skeleton";
import "./DashboardTableSkeleton.scss";
// import "../../components/dashboard/dashboard.scss";

interface DashboardTableSkeletonProps {
  limit: number;
  // tableHeight: number;
}

const DashboardTableSkeleton = ({
  limit,
  // tableHeight,
}: DashboardTableSkeletonProps) => {
  const tableSkeleton = Array.from({ length: limit }).map((_, i) => ({
    id: i,
  }));

  return (
    <DataTable
      value={tableSkeleton}
      scrollable
      // scrollHeight={`${100}svh `}
      className="dashboard-table-skeleton"
    >
      {/* Name Column - matches table-name-column */}
      <Column
        header={
          <div className="sortable-header name-col-header">
            Name
            <i className="sort-icon pi pi-sort-alt" style={{ opacity: 0 }} />
          </div>
        }
        className="table-name-column"
        body={
          <div className="skeleton-cell">
            <Skeleton width="87%" height="18px" />
          </div>
        }
      />

      {/* Category Column */}
      <Column
        header={
          <div className="padding-left-2">
            Category
          </div>
        }
        className="category-col"
        body={
          <div className="skeleton-cell"
          style={{paddingRight:"30px"}}
          >
            <Skeleton width="88px" height="26px" borderRadius="20px" />
          </div>
        }
      />

      {/* Description Column */}
      <Column
        header={
          <div className="padding-left-2">
            Description
          </div>
        }
        className="description-col"
        body={
          <div className="skeleton-cell "
          style={{marginRight:"30px"}}
          >
            <Skeleton width="100%" height="18px" />
            {/* <Skeleton width="80%" height="18px" style={{ marginTop: "4px" }} /> */}
          </div>
        }
      />

      {/* Price Column */}
      <Column
        header={
          <div className="sortable-header padding-left-4">
            Price
            <i className="sort-icon pi pi-sort-alt" style={{ opacity: 0 }} />
          </div>
        }
        className="price-col"
        body={
          <div className="skeleton-cell">
            <Skeleton width="58%" height="18px" />
          </div>
        }
      />

      {/* Taste Type Column */}
      <Column
        header={
          <div className="padding-left-6">
            Taste Type
          </div>
        }
        className="taste-type-col"
        body={
          <div className="skeleton-cell">
            <Skeleton width="70%" height="18px" />
          </div>
        }
      />

      {/* Stocks Column */}
      <Column
        header={
          <div className="padding-left-8">
            Stocks
          </div>
        }
        className="stock-col"
        body={
          <div className="skeleton-cell skeleton-stock padding-left-4">
            <Skeleton width="50px" height="36px" borderRadius="20px" />
          </div>
        }
      />

      {/* Expiry Column */}
      <Column
        header={
          <div  className="padding-left-8">
            Expiry
          </div>
        }
        className="expiry-col"
        body={
          <div className="skeleton-cell">
            <Skeleton width="80%" height="18px" />
          </div>
        }
      />

      {/* Active Column */}
      <Column
        header={
          <div className="padding-left-10">
            Active
          </div>
        }
        className="active-col"
        body={
          <div className="skeleton-cell skeleton-switch">
            <Skeleton width="52px" height="30px" borderRadius="20px" />
          </div>
        }
      />

      {/* Action Column */}
      <Column
        header={
          <div className="padding-left-10">
            Action
          </div>
        }
        className="action-col"
        body={
          <div className="skeleton-cell skeleton-actions">
            <Skeleton width="18px" height="24px" shape="circle" />
            {/* <Skeleton width="24px" height="24px" shape="circle" /> */}
          </div>
        }
      />
    </DataTable>
  );
};

export default DashboardTableSkeleton;