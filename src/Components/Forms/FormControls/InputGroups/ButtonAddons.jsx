import { Card, CardBody, Col, Input, InputGroup } from "reactstrap";
import { ButtonAddonsParagraph, ButtonAddonsTitle, Submit } from "../../../../Constant";
import { Btn } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function ButtonAddons() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={ButtonAddonsTitle} subTitle={ButtonAddonsParagraph}/>
        <CardBody className="card-wrapper input-group-wrapper">
          <InputGroup>
            <Btn color='secondary' outline id="button-addon1">{'$ 25'}</Btn>
            <Input type="text" id="button-addon1"/>
          </InputGroup>
          <InputGroup>
            <Input type="text" placeholder="Recipient's username" id="button-addon2"/>
            <Btn color='warning' outline id="button-addon2">{Submit}</Btn>
          </InputGroup>
          <InputGroup>
            <Btn color='secondary'><span>&#8364; </span></Btn>
            <Btn color='warning'>{'0.0114419'}</Btn>
            <Input type="text"/>
          </InputGroup>
          <InputGroup>
            <Input type="text" placeholder="Recipient's username"/>
            <Btn color='secondary'><span>&#8377;</span></Btn>
            <Btn color='warning'>{'500'}</Btn>  
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
