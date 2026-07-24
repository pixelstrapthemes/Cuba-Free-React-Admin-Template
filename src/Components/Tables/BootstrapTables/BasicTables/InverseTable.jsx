import { Card, Col } from "reactstrap";
import { InverseTableEndText, InverseTableTitle, TableInverseCode, UseClass } from "../../../../Constant";
import { inverseTableBody, inverseTableHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonTable from "./Common/CommonTable";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function InverseTable() {
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={InverseTableTitle} 
                span={<>{UseClass} <code>{TableInverseCode}</code> {InverseTableEndText}</>} />
            <CommonTable tableClass='table-inverse' headData={inverseTableHeader} headRowClass='border-bottom-light'>
              {inverseTableBody.map((data)=>(
                <tr key={data.id}>
                    <th scope="row">{data.id}</th>
                    <td>{data.firstName}</td>
                    <td>{data.lastName}</td>
                    <td>{data.office}</td>
                    <td>{data.position}</td>
                    <td>{data.salary}</td>
                    <td>{data.joinDate}</td>
                    <td>{data.age}</td>
                </tr>
              ))}
         </CommonTable>
        </Card>
    </Col>
  )
}
