import { Card, Col, Row } from "reactstrap";
import { TableHeadOptionsCode, TableHeadOptionsEndText, TableHeadOptionsText1, TableHeadOptionsTitle, Thead, ToMake } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { tableHeadOptionBody, tableHeadOptionHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function TableHeadOptions() {
  return (
    <Col sm={6}> 
        <Card>
            <CommonHeader smallHeading={TableHeadOptionsTitle}
             span={<>{TableHeadOptionsText1} <code>{TableHeadOptionsCode}</code> {ToMake} <code>{Thead}</code> {TableHeadOptionsEndText}</>}/>
            <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
                <CommonTable headClass='table-dark' headData={tableHeadOptionHeader}>
                    {tableHeadOptionBody.map((data)=>(
                      <tr key={data.id}>
                        <th scope="row">{data.id}</th>
                        <td>{data.firstName}</td>
                        <td>{data.lastName}</td>
                        <td>{data.userName}</td>
                      </tr>  
                    ))}
                </CommonTable>
            </Col>
            </Row>
        </Card>
    </Col>
  )
}
