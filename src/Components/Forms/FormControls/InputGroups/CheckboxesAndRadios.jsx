import { Card, CardBody, Col, Input, InputGroup, InputGroupText } from "reactstrap";
import { CheckboxAndRadioParagrah1, CheckboxAndRadioParagrah2, CheckboxesAndRadiosTitle, FormCheckInlineCodeText, ToThe } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function CheckboxesAndRadios() {
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={CheckboxesAndRadiosTitle} 
         subTitle={<>{CheckboxAndRadioParagrah1} <code>{'.mt-0'}</code> {ToThe} <code>{FormCheckInlineCodeText}</code> {CheckboxAndRadioParagrah2}</>}/> 
        <CardBody className="checkbox-checked card-wrapper input-group-wrapper">
          <InputGroup>
            <InputGroupText>
              <Input className="mt-0" type="checkbox" value=""/>
            </InputGroupText>
            <Input type="text"/>
          </InputGroup>
          <InputGroup>
            <InputGroupText>
              <Input className="mt-0" type="radio" value="" defaultChecked/>
            </InputGroupText>
            <Input type="text"/>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
