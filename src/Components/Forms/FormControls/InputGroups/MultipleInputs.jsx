import { Card, CardBody, Col, Input, InputGroup, InputGroupText } from "reactstrap";
import { FirstAndLastName, InputText, MultipleInputsEndText, MultipleInputsText, MultipleInputsTitle } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function MultipleInputs() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={MultipleInputsTitle} 
            subTitle={<>{MultipleInputsText} <code>&lt;{InputText}&gt;</code> {MultipleInputsEndText} <code>&lt;{InputText}&gt;</code></>}/>
        <CardBody className="common-flex main-custom-form card-wrapper">
          <InputGroup>
            <InputGroupText>{FirstAndLastName}</InputGroupText>
            <Input type="text" />
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <InputGroupText>{'$'}</InputGroupText>
            <InputGroupText>{'0.00'}</InputGroupText>
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <Input type="text" />
            <InputGroupText>{'$'}</InputGroupText>
            <InputGroupText>{'0.00'}</InputGroupText>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
