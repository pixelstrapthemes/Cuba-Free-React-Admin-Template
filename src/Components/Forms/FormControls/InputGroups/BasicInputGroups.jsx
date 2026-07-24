import { Card, CardBody, Col, Input, InputGroup, InputGroupText, Label, Row,} from "reactstrap";
import { Basic, BasicInputGroupsEndText, BasicInputGroupsParagraph1, BasicInputGroupsTitle, FlexNowrapCodeText, LabelText, WithTextArea, Wrapping, WrappingParagraph, YourVanityUrl,} from "../../../../Constant";
import { H6, P } from "../../../../AbstractElements";
import CommonCardFooter from "../Common/CommonCardFooter";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

function BasicInputGroups () {
  return (
    <Col xl={6}>
      <Card>
        <CommonHeaderWithPara heading={BasicInputGroupsTitle}
          subTitle={<>{BasicInputGroupsParagraph1} <code>&lt;{LabelText}&gt;</code> {BasicInputGroupsEndText}</>}/>
        <CardBody>
          <Row className="g-3">
            <Col md={12}>
              <div className="card-wrapper border rounded-3 main-custom-form input-group-wrapper">
                <H6 className="sub-title fw-bold">{Basic}</H6>
                <InputGroup>
                  <InputGroupText id="basic-addon1">{"@"}</InputGroupText>
                  <Input type="text" placeholder="Username" />
                </InputGroup>
                <InputGroup>
                  <Input type="text" placeholder="Recipient's username" />
                  <InputGroupText id="basic-addon2">{"@example.com"}</InputGroupText>
                </InputGroup>
                <Label htmlFor="basic-url">{YourVanityUrl}</Label>
                <InputGroup>
                  <InputGroupText id="basic-addon3">{"https://example.com/"}</InputGroupText>
                  <Input type="text" />
                </InputGroup>
                <InputGroup>
                  <InputGroupText>{"$"}</InputGroupText>
                  <Input type="text" /><InputGroupText>{".00"}</InputGroupText>
                </InputGroup>
                <InputGroup>
                  <Input type="text" placeholder="Username" /><InputGroupText>{"@"}</InputGroupText>
                  <Input type="text" placeholder="Server" />
                </InputGroup>
                <InputGroup>
                  <InputGroupText>{WithTextArea}</InputGroupText>
                  <Input type="textarea" />
                </InputGroup>
              </div>
            </Col>
            <Col xs={12}>
              <div className="card-wrapper border rounded-3 input-radius">
                <H6 className="sub-title fw-bold">{Wrapping} </H6>
                <P className="f-m-light mb-1">{WrappingParagraph} <code>{FlexNowrapCodeText}</code>.</P>
                <InputGroup className="flex-nowrap"><InputGroupText id="addon-wrapping">{"@"}</InputGroupText>
                  <Input type="text" placeholder="Username" />
                </InputGroup>
              </div>
            </Col>
          </Row>
        </CardBody>
        <CommonCardFooter color1='primary' color2='light' />
      </Card>
    </Col>
  )
};
export default BasicInputGroups;