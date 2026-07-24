import { Card, Col, Row } from "reactstrap";
import { ALarge, CaptionCode, CaptionTitle, UserList } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { captionTableBody, captionTableHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function CaptionTable() {
  const CaptionEndText = 'functions like a heading for a table. It helps users with screen readers to find a table and understand what it’s about and decide if they want to read it.';
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={CaptionTitle} span={<>{ALarge} <code>&lt;{CaptionCode}&gt;</code> {CaptionEndText}</>}/>
            <Row className="card-block">
              <Col sm={12} lg={12} xl={12}>
                <CommonTable caption={UserList} headData={captionTableHeader}>
                    {captionTableBody.map((data)=>(
                      <tr key={data.id}>
                        <th scope="row">{data.id}</th>
                        <td>{data.employeeName}</td>
                        <td>{data.email}</td>
                        <td>{data.experience}</td>
                        <td>{data.sex}</td>
                        <td>{data.number}</td>
                        <td>{data.age}</td>
                      </tr>
                    ))}
                </CommonTable>
              </Col>
            </Row>
        </Card>
    </Col>
  )
}
