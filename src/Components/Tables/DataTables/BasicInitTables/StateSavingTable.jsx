import { Card, CardBody, Col } from "reactstrap";
import { useState } from "react";
import { And, LocalStorageCode, Option, SessionStorageCode, StateDurationCode, StateLoadCallbackCode, StateSaveCallbackCode, StateSaveCode, StateSaveStrong, StateSavingText6, StateSavingText7, StateSavingText8, StateSavingText9, StateSavingTitle } from "../../../../Constant";
import { stateSavingTableColumns, stateSavingTableData } from "../../../../Data/TablesData/BasicInitTablesData";
import DataTable from "react-data-table-component";
import { CommonSearchBar } from "../Common/CommonSearchBar";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function StateSavingTable() {
  const [filterText, setFilterText] = useState("");
  const StateSavingText1 = "DataTables has the option of being able to save the state of a table (its paging position, ordering state etc) so that is can be restored when the user reloads a page, or comes back to the page after visiting a sub-page. This state saving ability is enabled by the";
  const StateSavingText2 = "The built in state saving method uses the HTML5";
  const StateSavingText3 = "APIs for efficient storage of the data. Please note that this means that the built in state saving option";
  const StateSavingText4 = "as these browsers do not support these APIs. Alternative options of using cookies or saving the state on the server through Ajax can be used through the";
  const StateSavingText5 = "The duration for which the saved state is valid and can be used to restore the table state can be set using the";
  const filteredItems = stateSavingTableData.filter((item) => {
    return Object.values(item).some((value) => value && value.toString().toLowerCase().includes(filterText.toLowerCase()));
  });
  return (
    <Col sm={12}>
      <Card className="state-saving zero-config">
        <CommonHeader
          headerClassName="pb-0 card-no-border"
          smallHeading={StateSavingTitle}
          span={
            <>
              {StateSavingText1}{" "}
              <code className="option" title="DataTables initialisation option">
                {StateSaveCode}
              </code>{" "}
              {Option}.
              <span>
                {StateSavingText2} <code>{LocalStorageCode}</code> {And} <code>{SessionStorageCode}</code> {StateSavingText3}
                <strong>{StateSaveStrong}</strong> {StateSavingText4}{" "}
                <code className="option" title="DataTables initialisation option">
                  {StateSaveCallbackCode}
                </code>{" "}
                {And}{" "}
                <a href="//datatables.net/reference/option/stateLoadCallback">
                  <code className="option" title="DataTables initialisation option">
                    {StateLoadCallbackCode}
                  </code>
                </a>{" "}
                {Option}.
              </span>
              <span>
                {StateSavingText5}{" "}
                <code className="option" title="DataTables initialisation option">
                  {StateDurationCode}
                </code>{" "}
                {StateSavingText6} <code>{LocalStorageCode}</code> {StateSavingText7}
                <code>{SessionStorageCode}</code> {StateSavingText8}
              </span>
              <span>
                {StateSavingText9}{" "}
                <code className="option" title="DataTables initialisation option">
                  {StateSaveCode}
                </code>{" "}
                {Option}.
              </span>{" "}
            </>
          }
        />
        <CardBody className="zero-configure state-saving-table">
          <CommonSearchBar onFilter={(e) => setFilterText(e.target.value)} filterText={filterText} />
          <DataTable data={filteredItems} columns={stateSavingTableColumns} pagination highlightOnHover striped />
        </CardBody>
      </Card>
    </Col>
  );
}
