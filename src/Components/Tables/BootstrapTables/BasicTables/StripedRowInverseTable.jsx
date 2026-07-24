import { Card, Col, Row } from "reactstrap";
import { StripedRowInverseTableTitle, StripedTableCode, Use } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { stripedRowInverseBody, stripedRowInverseHead } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function StripedRowInverseTable() {
  const StripedRowInverseTableEndText = "to add zebra-striping to any table row within the. This styling doesn't work in IE8 and below as :nth-child CSS selector isn't supported.";
  return (
    <Col sm={6}>
        <Card>
            <CommonHeader smallHeading={StripedRowInverseTableTitle} 
                span={<>{Use} <code>{StripedTableCode}</code> {StripedRowInverseTableEndText}</>} />
            <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
                <CommonTable strip={true} headData={stripedRowInverseHead}>
                    {stripedRowInverseBody.map((data)=>(
                        <tr key={data.id}>
                            <th scope="row">{data.id}</th>
                            <td>{data.dessert}</td>
                            <td>{data.calories}</td>
                            <td>{data.fat}</td>
                            <td>{data.price}</td>
                        </tr>
                    ))}
                </CommonTable>
            </Col>
            </Row>
        </Card>
    </Col>
  )
}
