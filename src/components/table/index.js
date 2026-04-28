import Pagination from "../pagination";
import "./styles.scss";

const Table = ({
  headers = [],
  children,
  totalCounts,
  currentPage,
  onPageChange,
  onSelectAll,
  selectedAll,
  onChangeLimit,
  hasData = true
}) => {

  return (
    <div>
      <table
        cellSpacing={0}
        className="blync-table"
        style={{
          borderRadius: 30,
          borderCollapse: "separate",
          borderSpacing: "0",
        }}
      >
        <thead>
          <tr className="table-row">
            {/* <th className="header-item-checkbox">
              <Checkbox onChange={(e) => onSelectAll(e.target.checked)} checked={selectedAll} />
            </th> */}
            {headers.map((it, index) => (
              <th className="header-item" key={`${index}`}>
                {it}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      {hasData && <Pagination
        totalCounts={totalCounts}
        currentPage={currentPage}
        onPageChange={onPageChange}
        onChangeLimit={onChangeLimit}
      />}
    </div>
  );
};

export default Table;
