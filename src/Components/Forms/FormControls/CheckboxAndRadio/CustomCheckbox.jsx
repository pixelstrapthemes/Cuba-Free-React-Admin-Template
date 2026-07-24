import { Card, CardBody, Col, Row } from "reactstrap";
import { And,  CheckboxCodeText, CheckboxEndText, CheckboxSolidCodeText, CustomCheckboxText2, CustomCheckboxText3, CustomCheckboxTitle, FormCheckInputText, FormCheckLabelText, UseTheText } from "../../../../Constant";
import BorderedCheckbox from "./BorderedCheckbox";
import IconCheckbox from "./IconCheckbox";
import FilledCheckbox from "./FilledCheckbox";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function CustomCheckbox() {
  return (
    <Col xs={12}>
      <Card>
        <CommonHeaderWithPara heading={CustomCheckboxTitle} subTitle={<>{UseTheText} 
            <code>{FormCheckInputText}</code> {And} <code>{FormCheckLabelText} </code> 
            {CheckboxEndText} {CustomCheckboxText2} <code>{CheckboxSolidCodeText} </code> 
            {CustomCheckboxText3} <code>{CheckboxCodeText}.</code></>}/>
        <CardBody>
          <Row className="g-3">
            <BorderedCheckbox />
            <IconCheckbox/>
            <FilledCheckbox/>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
