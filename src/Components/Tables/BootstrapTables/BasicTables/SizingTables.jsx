import { Card, Col, Row } from "reactstrap";
import { ClassToThe, DefaultTableAdd, DefaultTableCode, EXtraSmallTableCode, ExtraSmallTableAdd, LargeTableAdd, LargeTableCode, SizingTablesEndText, SizingTablesText1, SizingTablesTitle, SmallTableAdd, SmallTableCode, TableCode, TableXlCode } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { sizingTablesBody, sizingTablesHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function SizingTables() {
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={SizingTablesTitle} span={<>{SizingTablesText1} <code>{TableXlCode} </code>{ClassToThe}<code>.{TableCode} </code>
                {LargeTableAdd} <code>{LargeTableCode}</code> {DefaultTableAdd} <code>{DefaultTableCode}</code> {SmallTableAdd} <code>{SmallTableCode}</code> {ExtraSmallTableAdd} <code>{EXtraSmallTableCode}</code> {SizingTablesEndText}</>} />
            <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
                <CommonTable size='lg' headData={sizingTablesHeader}>
                    {sizingTablesBody.map((data)=>(
                        <tr key={data.id}>
                            <th scope="row">{data.id}</th>
                            <td>{data.employeeName}</td>
                            <td>{data.date}</td>
                            <td className={`font-${data.color}`}>{data.status}</td>
                            <td>{data.hours}</td>
                            <td>{data.performance}</td>
                        </tr>
                    ))}
                </CommonTable>
            </Col>
            </Row>
        </Card>
    </Col>
  )
}
