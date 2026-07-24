import { Card, CardBody, Col, Input, InputGroup, InputGroupText } from "reactstrap";
import { DefaultInput, InputGroupCodeText, LargeInput, SizingParagraph1, SizingParagraph2, SizingTitle, SmallInput } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function Sizing() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={SizingTitle} subTitle={<>{SizingParagraph1} <code>{InputGroupCodeText}</code> {SizingParagraph2}</>}/>
        <CardBody className="card-wrapper input-group-wrapper">
          <InputGroup size="sm">
            <InputGroupText id="inputGroup-sizing-sm"> {SmallInput} </InputGroupText>
            <Input type="text"/>
          </InputGroup>
          <InputGroup size="default">
            <InputGroupText id="inputGroup-sizing-default"> {DefaultInput} </InputGroupText>
            <Input type="text"/>
          </InputGroup>
          <InputGroup size="lg">
            <InputGroupText id="inputGroup-sizing-lg"> {LargeInput} </InputGroupText>
            <Input type="text"/>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
