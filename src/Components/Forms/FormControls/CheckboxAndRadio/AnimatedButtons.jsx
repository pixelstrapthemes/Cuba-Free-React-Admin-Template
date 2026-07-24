import { Card, CardBody, Col, FormGroup, Input, Label, Row } from "reactstrap";
import {
  AnimatedButtonEndText,
  AnimatedButtonsTitle,
  RadioAnimatedCodeText,
  UseTheText,
} from "../../../../Constant";
import { animatedButtonsData } from "../../../../Data/FormsData/FormControlsData";
import { H6 } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function AnimatedButtons() {
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={AnimatedButtonsTitle}
          subTitle={
            <>
              {UseTheText} <code>{RadioAnimatedCodeText}</code>{" "}
              {AnimatedButtonEndText}{" "}
            </>
          }
        />
        <CardBody>
          <Row className="g-3">
            {animatedButtonsData.map((data) => (
              <Col sm={6} key={data.id}>
                <div className="card-wrapper border rounded-3 checkbox-checked animated-button">
                  <H6 className="sub-title">{data.title}</H6>
                  {data.child.map((item) => (
                    <FormGroup key={item.id} check>
                      <Input
                        className={`${item.type}_animated`}
                        type={item.type}
                        defaultChecked={item.check ? item.check : ""}
                        name={item.name ? item.name : ""}
                      />
                      <Label className="d-block">{item.text}</Label>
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
