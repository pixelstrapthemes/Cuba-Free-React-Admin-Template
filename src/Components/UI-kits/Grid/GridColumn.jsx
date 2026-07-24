import { Card, CardBody, Col, Row } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { GridColumnText1, GridColumnText2, GridColumnTitle } from "../../../Constant";
import { gridColumnData } from "../../../Data/UiKitsData/GridData";

const GridColumn = () => {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara
          heading={GridColumnTitle}
          subTitle={
            <>
              {GridColumnText1} <code>{".col-md-* "}</code>
              {GridColumnText2}
            </>
          }
        />
        <CardBody className="grid-showcase nesting-grid">
          <Row>
            {gridColumnData.map((data) => (
              <div className={`col-md-${data.columnClass} text-center`} key={data.id}>
                <span>{data.text}</span>
              </div>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default GridColumn;
