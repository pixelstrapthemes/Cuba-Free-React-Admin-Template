import { Card, Col } from "reactstrap";
import { CustomColorHoverStrippedTitle, InverseTableEndText, UseClass } from "../../../../Constant";
import CommonTable from "./Common/CommonTable";
import { customColorHoverStrippedBody, customColorHoverStrippedHead } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function CustomColorHoverStripped() {
  return (
    <Col sm={12}>
        <Card>
            <CommonHeader smallHeading={CustomColorHoverStrippedTitle} span={<>{UseClass} 
              <code>{'table-hover, table-striped table-*table-info,table-success,table-success,table-info,table-danger,table-primary,table-secondary,table-light,table-active'}</code> 
              {InverseTableEndText}</>} />
                <CommonTable strip={true} hover={true} tableClass='bg-primary' headClass='tbl-strip-thad-bdr' headData={customColorHoverStrippedHead}>
                    {customColorHoverStrippedBody.map((data)=>(
                      <tr key={data.id}>
                        <th scope="row">{data.id}</th>
                        <td>{data.title}</td>
                        <td>{data.year}</td>
                        <td>{data.studio}</td>
                        <td>{data.budget}</td>
                        <td>{data.boxOffice}</td>
                      </tr>
                    ))}
                </CommonTable>
        </Card>
    </Col>
  )
}
