import { Card, Col, Row } from "reactstrap";
import { DashedBorderText1, DashedBorderTitle, DashedTableCode, DottedBorderText, DottedTableCode, DoubleBorderText, DoubleTableCode } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { dashedBorderBody, dashedBorderHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function DashedBorder() {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader
          headerClassName="border-bottom-0"
          smallHeading={DashedBorderTitle}
          span={
            <>
              {" "}
              {DashedBorderText1} <code>{DashedTableCode} </code>
              {DottedBorderText} <code>{DottedTableCode}</code> {DoubleBorderText} <code>{DoubleTableCode}</code>
            </>
          }
        />
        <Row className="card-block">
          <Col sm={12} lg={12} xl={12}>
            <CommonTable tableClass="table-dashed" headData={dashedBorderHeader}>
              {dashedBorderBody.map((data) => (
                <tr key={data.id}>
                  <th scope="row">{data.id}</th>
                  <td>{data.activity}</td>
                  <td>{data.category}</td>
                  <td>{data.time}</td>
                  <td>{data.instructor}</td>
                  <td>{data.capacity}</td>
                </tr>
              ))}
            </CommonTable>
          </Col>
        </Row>
      </Card>
    </Col>
  );
}
