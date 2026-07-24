import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import { ZeroConfiguration } from "../../../../Constant";
import DataTable from "react-data-table-component";
import { zeroConfigurationTableColumns, zeroConfigurationTableData } from "../../../../Data/TablesData/BasicInitTablesData";
import { CommonSearchBar } from "../Common/CommonSearchBar";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function ZeroConfigurationTable() {
  const [filterText, setFilterText] = useState("");
  const ZeroConfigurationText1 = "DataTables has most features enabled by default, so all you need to do to use it with your own tables is to call the construction function:";
  const ZeroConfigurationText2 = "Searching, ordering and paging goodness will be immediately added to the table, as shown in this example.";
  const filteredItems = zeroConfigurationTableData.filter((item) => {
    return Object.values(item).some((value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase()));
  });
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader
          headerClassName="pb-0 card-no-border"
          smallHeading={ZeroConfiguration}
          span={
            <>
              {ZeroConfigurationText1} <code>{"$().DataTable();"}</code> <span>{ZeroConfigurationText2}</span>{" "}
            </>
          }
        />
        <CardBody className="zero-configure">
          <CommonSearchBar onFilter={(e) => setFilterText(e.target.value)} filterText={filterText} />
          <div className="table-responsive">
            <DataTable data={filteredItems} columns={zeroConfigurationTableColumns} pagination highlightOnHover striped />
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
