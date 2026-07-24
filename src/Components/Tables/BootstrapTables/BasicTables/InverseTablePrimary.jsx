import { Card, Col } from "reactstrap";
import { InversePrimaryColorCode, InverseTablePrimaryText2, InverseTablePrimaryTitle, UseClass } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { inversePrimaryBody, inversePrimaryHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function InverseTablePrimary() {
  const InverseTablePrimaryEndText = 'To set the light background color use .bg-[color] class where [color] is the value of your selected color from stack color palette. So for teal color background class will be .bg-teal';
  return (
    <Col sm={12}>
        <Card>
         <CommonHeader smallHeading={InverseTablePrimaryTitle} 
            span={<>{UseClass} <code>{InversePrimaryColorCode}</code> {InverseTablePrimaryText2}<br/>{InverseTablePrimaryEndText}</>}/>
         <CommonTable strip={true} headData={inversePrimaryHeader} tableClass='primary' headClass='tbl-strip-thad-bdr' >
            {inversePrimaryBody.map((data) => (
              <tr key={data.id}>
                <th scope="row">{data.id}</th>
                <td>{data.firstName}</td>
                <td>{data.lastName}</td>
                <td>{data.company}</td>
                <td>{data.salary}</td>
                <td>{data.email}</td>
                <td>{data.position}</td>
                <td>{data.country}</td>
              </tr>
            ))}
         </CommonTable>
        </Card>
    </Col>
  )
}
