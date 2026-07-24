import { Card, Col } from "reactstrap";
import { BasicTableBorderBottomColorTitle, BasicTableEndText, BasicTableText2, BorderBottomCode, TableCode, UseClass } from "../../../../Constant";
import { basicTableBody, basicTableHeader } from "../../../../Data/TablesData/BootstrapBasicTablesData";
import { Badges, Image } from "../../../../AbstractElements";
import CommonTable from "./Common/CommonTable";
import CommonHeader from "../../../../CommonComponent/CommonHeader";

export default function BasicTableBorderBottomColor() {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader
          smallHeading={BasicTableBorderBottomColorTitle}
          span={
            <>
              {UseClass} <code>{TableCode}</code> {BasicTableText2} <code>{BorderBottomCode}</code> {BasicTableEndText}
            </>
          }
        />
        <CommonTable headData={basicTableHeader} headRowClass="border-bottom-primary">
          {basicTableBody.map((data) => (
            <tr className={`border-bottom-${data.color}`} key={data.id}>
              <th scope="row">{data.id}</th>
              <td>
                {" "}
                <Image className="img-30 me-2" src={data.image} alt="users" body={true} />
                {data.firstname}
              </td>
              <td>{data.lastName}</td>
              <td>{data.userName}</td>
              <td>{data.designation}</td>
              <td>{data.company}</td>
              <td>
                <Badges color={`light-${data.badgeColor}`} className={`txt-${data.badgeColor}`}>
                  {data.language}
                </Badges>
              </td>
              <td>{data.country}</td>
            </tr>
          ))}
        </CommonTable>
      </Card>
    </Col>
  );
}
