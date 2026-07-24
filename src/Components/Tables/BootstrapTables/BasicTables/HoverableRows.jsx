import { Card, Col } from "reactstrap";
import { HoverTableCode, HoverableRowText1, HoverableRowText2, HoverableRowText3, HoverableRowsTitle, SmallClass, SolidBorderTableCode, TableBorderHorizontalCode } from "../../../../Constant";
import { hoverableRowsBody, hoverableRowsHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonTable from "./Common/CommonTable";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function HoverableRows() {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader
          smallHeading={HoverableRowsTitle}
          span={
            <>
              {HoverableRowText1} <code>{HoverTableCode} </code>
              {HoverableRowText2} <code>{TableBorderHorizontalCode}</code> {HoverableRowText3} <code>{SolidBorderTableCode}</code> {SmallClass}
            </>
          }
        />
        <CommonTable tableClass="signal-table hoverable-table" headData={hoverableRowsHeader} hover={true}>
          {hoverableRowsBody.map((data) => (
            <tr key={data.id}>
              <th scope="row">{data.id}</th>
              <td>
                <div>
                  <i className={`bg-light-${data.color} font-${data.color}`}>{data.icon}</i>
                  <span className={`font-${data.color}`}>{data.status}</span>
                </div>
              </td>
              <td>{data.signalName}</td>
              <td>{data.security}</td>
              <td>{data.stage}</td>
              <td>{data.schedule}</td>
              <td>{data.teamLead}</td>
            </tr>
          ))}
        </CommonTable>
      </Card>
    </Col>
  );
}
