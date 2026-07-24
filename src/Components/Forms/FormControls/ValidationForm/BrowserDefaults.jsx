import { Card, CardBody, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { AgreePolicy, BrowserDefaultsTitle, ChooseFile, ConfirmationText, DescriptionLabel, EmailAddress, FirstName, Password, SubmitButton } from "../../../../Constant";
import { Btn } from "../../../../AbstractElements";
import RadioPayMethod from "../../Common/RadioPayMethod";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function BrowserDefaults() {
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={BrowserDefaultsTitle} subTitle={" Not interested in custom validation feedback messages or writing JavaScript to change form behaviors? Depending on your browser and OS,While these feedback styles cannot be styled with CSS, you can still customize the feedback text through JavaScript."} />
        <CardBody className="custom-input">
          <Form>
            <Row className="g-3">
              <Col xs={12}>
                <Label htmlFor="first-name">{FirstName}</Label>
                <Input id="first-name" type="text" placeholder="First name" required />
              </Col>
              <Col xs={12}>
                <Label htmlFor="exampleFormControlInput1">{EmailAddress}</Label>
                <Input id="exampleFormControlInput1" type="email" placeholder="pesamof475@saeoil.com" required />
              </Col>
              <Col xs={12}>
                <Label htmlFor="inputPassword2">{Password}</Label>
                <Input id="inputPassword2" type="password" required />
              </Col>
              <Col xs={12}>
                <Label htmlFor="validationDefault04">{"State"}</Label>
                <Input type="select" id="validationDefault04" required>
                  <option disabled value="">
                    {"Choose..."}
                  </option>
                  <option>{"U.K"} </option>
                  <option>{"Thailand"}</option>
                  <option>{"India"} </option>
                  <option>{"U.S"}</option>
                </Input>
              </Col>
              <Col xs={12}>
                <Label htmlFor="formFile">{ChooseFile}</Label>
                <Input id="formFile" type="file" required />
              </Col>
              <RadioPayMethod colClass="col-12" />
              <Col xs={12}>
                <Label for="exampleFormControlTextarea1">{DescriptionLabel}</Label>
                <Input type="textarea" id="exampleFormControlTextarea1" rows="3" />
              </Col>
              <Col xs={12} className="checkbox-checked">
                <Input type="checkbox" className="me-2" id="flexCheckDefault" value="" />
                <Label for="flexCheckDefault" check>
                  {AgreePolicy}
                </Label>
              </Col>
              <Col xs={12}>
                <FormGroup check switch>
                  <Input type="checkbox" className="me-2" id="flexSwitchCheckDefault" role="switch" required />
                  <Label for="flexSwitchCheckDefault" check>
                    {" "}
                    {ConfirmationText}
                  </Label>
                </FormGroup>
              </Col>
              <Col xs={12}>
                <Btn color="primary" type="submit">
                  {SubmitButton}
                </Btn>
              </Col>
            </Row>
          </Form>
        </CardBody>
      </Card>
    </Col>
  );
}
