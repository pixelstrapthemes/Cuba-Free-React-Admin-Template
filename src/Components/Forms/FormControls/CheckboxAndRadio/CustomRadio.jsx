import { Card, CardBody, Col, Row } from "reactstrap";
import { And, CustomRadiosTitle, DefaultRadioEndText, FormCheckInputText, FormCheckLabelText, UseTheText,} from "../../../../Constant";
import BorderedRadio from "./BorderedRadio";
import IconsRadio from "./IconsRadio";
import FilledRadio from "./FilledRadio";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function CustomRadio() {
  return (
    <Col xs={12}>
      <Card>
        <CommonHeaderWithPara
          heading={CustomRadiosTitle}
          subTitle={<> {UseTheText} <code>{FormCheckInputText}</code> {And} <code>{FormCheckLabelText}</code> {DefaultRadioEndText} </>}/>
        <CardBody>
          <Row className="g-3">
             <BorderedRadio/>
             <IconsRadio/>
             <FilledRadio/>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
