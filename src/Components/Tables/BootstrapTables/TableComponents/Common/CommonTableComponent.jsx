import { Card, Col, Row, Table } from "reactstrap";
import CommonHeaderWithPara from "../../../../../CommonComponent/CommonHeaderWithPara";

export default function CommonTableComponent({title,data,tableClass}) {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara heading={title}/>
        <div>
          <Row className="card-block">
            <Col sm={12} lg={12} xl={12}>
              <Table className={tableClass?tableClass:''} responsive bordered>
                  <tbody>
                  {data.map((component, index) => (
                      <tr key={index}>
                        <td className={component.tdClassName?component.tdClassName:''}>{component.tittle}</td>
                        <td className='w-50'>
                          {component.tableColData}</td>
                        <td>
                          {component.details.map((detail, i) => (
                            <span key={i}>{detail.text} {detail.code && <code>{detail.code}</code>} &nbsp;</span> 
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
              </Table>
            </Col>
          </Row>
        </div>
      </Card>
    </Col>
  );
}
