import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import { ScrollVerticalTitle } from "../../../../Constant";
import { scrollVerticalDynamicHeightColumns, scrollVerticalDynamicHeightData } from "../../../../Data/TablesData/BasicInitTablesData";
import DataTable from "react-data-table-component";
import { CommonSearchBar } from "../Common/CommonSearchBar";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function ScrollVerticalDynamicHeight() {
  const [filterText, setFilterText] = useState("");
  const ScrollVerticalText1 = "This example shows a vertically scrolling DataTable that makes use of the CSS3 vh unit in order to dynamically resize the viewport based on the browser window height. The vh unit is effectively a percentage of the browser window height. So the 50vh used in this example is 50% of the window height. The viewport size will update dynamically as the window is resized.";
  const ScrollVerticalText2 = "A relatively modern browser is required for vh units to operate correctly. IE9+ supports the vh unit and all other evergreen browsers.";
  const filteredItems = scrollVerticalDynamicHeightData.filter((item) => {
    return Object.values(item).some((value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase()));
  });
  return (
    <Col sm={12}>
      <Card className="zero-config">
        <CommonHeader
          headerClassName="pb-0 card-no-border"
          smallHeading={ScrollVerticalTitle}
          span={
            <>
              {ScrollVerticalText1} <span>{ScrollVerticalText2}</span>
            </>
          }
        />
        <CardBody className="zero-configure dynamic-h-table">
          <CommonSearchBar onFilter={(e) => setFilterText(e.target.value)} filterText={filterText} />
          <DataTable data={filteredItems} columns={scrollVerticalDynamicHeightColumns} fixedHeader={true} fixedHeaderScrollHeight="400px" highlightOnHover striped />
        </CardBody>
      </Card>
    </Col>
  );
}
