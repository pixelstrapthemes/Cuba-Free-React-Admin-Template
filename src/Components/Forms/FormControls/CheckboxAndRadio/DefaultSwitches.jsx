import { Card, CardBody, Col, FormGroup, Input, Label, Row } from "reactstrap";
import { defaultSwitchesData } from "../../../../Data/FormsData/FormControlsData";
import { And, DefaultSwitchesTitle, FormCheckLabelText, FormSwitchCodeText, SwitchEndText, UseTheText } from "../../../../Constant";
import { H6 } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function DefaultSwitches() {
  return (
    <Col xs={12}>
      <Card>
        <CommonHeaderWithPara
          heading={DefaultSwitchesTitle}
          subTitle={
            <>
              {UseTheText} <code>{FormSwitchCodeText}</code> {And} <code>{FormCheckLabelText}</code> {SwitchEndText}
            </>
          }
        />
        <CardBody>
          <Row className="g-3 main-radio-wrapper">
            {defaultSwitchesData.map((data) => (
              <Col md={6} xl={4} key={data.id}>
                <div className="card-wrapper border rounded-3 rtl-input checkbox-checked">
                  <H6 className="sub-title">{data.title}</H6>
                  {data.child.map((item) => (
                    <FormGroup key={item.id} className={item.groupClass ? item.groupClass : ""} check switch>
                      <Input id={`switch-${item.id}`} type="checkbox" role="switch" defaultChecked={item.check ? item.check : ""} disabled={item.disabled ? item.disabled : ""} />
                      <Label for={`switch-${item.id}`} check>
                        {item.labelText}
                      </Label>
                    </FormGroup>
                  ))}
                </div>
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
