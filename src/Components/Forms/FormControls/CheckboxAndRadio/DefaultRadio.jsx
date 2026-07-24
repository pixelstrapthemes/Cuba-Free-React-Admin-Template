import { Card, CardBody, Col, FormGroup, Input, Label, Row } from "reactstrap";
import {
  And,
  CustomRadiosTitle,
  DefaultCheckedRadio,
  DefaultRadioEndText,
  DefaultRadioTitle,
  DisabledCheckedRadio,
  DisabledRadioSmall,
  DisabledRadios,
  FormCheckInputText,
  FormCheckLabelText,
  RightRadios,
  UseTheText,
} from "../../../../Constant";
import { H6 } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function DefaultRadio() {
  return (
    <Col xs={12}>
      <Card>
        <CommonHeaderWithPara
          heading={DefaultRadioTitle}
          subTitle={
            <>
              {UseTheText} <code>{FormCheckInputText}</code> {And}{" "}
              <code>{FormCheckLabelText}</code> {DefaultRadioEndText}
            </>
          }
        />
        <CardBody>
          <Row className="g-3 main-radio-wrapper">
            <Col sm={6} xl={4}>
              <div className="card-wrapper border rounded-3 checkbox-checked">
                <H6 className="sub-title">{CustomRadiosTitle}</H6>
                <FormGroup check>
                  <Input
                    id="flexRadioDefault1"
                    type="radio"
                    name="flexRadioDefault"
                  />
                  <Label for="flexRadioDefault1" check>
                    {DefaultRadioTitle}
                  </Label>
                </FormGroup>
                <FormGroup check>
                  <Input
                    id="flexRadioDefault2"
                    type="radio"
                    name="flexRadioDefault"
                    defaultChecked
                  />
                  <Label for="flexRadioDefault2" check>
                    {DefaultCheckedRadio}
                  </Label>
                </FormGroup>
              </div>
            </Col>
            <Col sm={6} xl={4}>
              <div className="card-wrapper border rounded-3 checkbox-checked">
                <H6 className="sub-title">{DisabledRadios}</H6>
                <FormGroup check>
                  <Input
                    id="flexRadioDisabled"
                    type="radio"
                    name="flexRadioDisabled"
                    disabled
                  />
                  <Label for="flexRadioDisabled" check>
                    {DisabledRadioSmall}
                  </Label>
                </FormGroup>
                <FormGroup check>
                  <Input
                    id="flexRadioCheckedDisabled"
                    type="radio"
                    name="flexRadioDisabled"
                    disabled
                  />
                  <Label for="flexRadioCheckedDisabled" check>
                    {DisabledCheckedRadio}
                  </Label>
                </FormGroup>
              </div>
            </Col>
            <Col sm={12} xl={4}>
              <div className="card-wrapper border rounded-3 checkbox-checked">
                <H6 className="sub-title">{RightRadios}</H6>
                <FormGroup check className="form-check-reverse">
                  <Input
                    id="flexRadioDefault3"
                    type="radio"
                    name="flexRadioDefault"
                  />
                  <Label for="flexRadioDefault3" check>
                    {DefaultRadioTitle}
                  </Label>
                </FormGroup>
                <FormGroup check className="form-check-reverse">
                  <Input
                    id="flexRadioCheckedDisabled1"
                    type="radio"
                    name="flexRadioDisabled"
                    checked
                    disabled
                  />
                  <Label for="flexRadioCheckedDisabled1" check>
                    {DisabledCheckedRadio}
                  </Label>
                </FormGroup>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
