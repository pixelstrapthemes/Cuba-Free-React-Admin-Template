import { Card, Col, Row } from "reactstrap";
import { ALarge, ResponsiveLightBackgroundTitle, ResponsiveLightCardCode, ResponsiveLightEndText } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { responsiveLightBackgroundBody, responsiveLightBackgroundHead } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function ResponsiveLightBackground() {
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={ResponsiveLightBackgroundTitle} 
                span={<>{ALarge} <code>{ResponsiveLightCardCode}</code> {ResponsiveLightEndText}</>} />
            <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
                <CommonTable tableClass='light-card' headData={responsiveLightBackgroundHead}>
                  {responsiveLightBackgroundBody.map((data)=>(
                    <tr key={data.id}>
                        <th scope="row">{data.id}</th>
                        <td>{data.task}</td>
                        <td>{data.email}</td>
                        <td>{data.phone}</td>
                        <td>{data.assign}</td>
                        <td>{data.date}</td>
                        <td>{data.price}</td>
                        <td className={`font-${data.color}`}>{data.status}</td>
                        <td>{data.progress}</td>
                    </tr>
                  ))}
                </CommonTable>
            </Col>
            </Row>
        </Card>
    </Col>
  )
}
