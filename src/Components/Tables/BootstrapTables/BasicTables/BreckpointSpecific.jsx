import { Card, Col, Row } from "reactstrap";
import { BreckpointSpecificTitle, TableResponsiveCode, Use } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { breckpointSpecificBody, breckpointSpecificHead } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function BreckpointSpecific() {
  const BreckpointSpecificEndText = 'functions like a heading for a table. It helps users with screen readers to find a table and understand what it’s about and decide if they want to read it.';
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={BreckpointSpecificTitle} 
                span={<>{Use} <code>{TableResponsiveCode}</code> {BreckpointSpecificEndText}</>} />
            <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
                <CommonTable tableClass='table-responsive-sm' headData={breckpointSpecificHead}>
                  {breckpointSpecificBody.map((data)=>(
                    <tr key={data.id}>
                        <th scope="row">{data.id}</th>
                        <td>{data.name}</td>
                        <td>{data.orderId}</td>
                        <td>{data.price}</td>
                        <td>{data.quantity}</td>
                        <td>{data.total}</td>
                    </tr>
                  ))}
                </CommonTable>
            </Col>
            </Row>
        </Card>
    </Col>
  )
}
