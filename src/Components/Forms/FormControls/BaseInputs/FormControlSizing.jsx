import { Card, CardBody, Col, Input } from "reactstrap";
import { And, FormControlLargeCodeText, FormControlSizingParagraph1, FormControlSizingTitle, FormControlSmallCodeText } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function FormControlSizing() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={FormControlSizingTitle} 
            subTitle={<>{FormControlSizingParagraph1} <code>{FormControlLargeCodeText}</code> {And} <code>{FormControlSmallCodeText}</code>.</>}/>
        <CardBody>
          <Input bsSize='sm' type="text" placeholder=".form-control-sm"/>
        </CardBody>
      </Card>
    </Col>
  );
}
