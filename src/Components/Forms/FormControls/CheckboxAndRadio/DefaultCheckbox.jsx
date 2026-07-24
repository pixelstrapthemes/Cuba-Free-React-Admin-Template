import { Card, CardBody, Col, FormGroup, Input, Label, Row } from "reactstrap";
import { And, CheckboxEndText, DefaultCheckboxTitle, FormCheckInputText, FormCheckLabelText, Indeterminate, IndeterminateCheckbox, UseTheText } from "../../../../Constant";
import { H6 } from "../../../../AbstractElements";
import { defaultCheckboxData } from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function DefaultCheckbox() {
  return (
    <Col xs={12}>
      <Card>
        <CommonHeaderWithPara heading={DefaultCheckboxTitle} 
            subTitle={<>{UseTheText} <code>{FormCheckInputText}</code> {And} <code>{FormCheckLabelText}</code> {CheckboxEndText}</>}/>
        <CardBody>
          <Row className="g-3">
            {defaultCheckboxData.map((data)=>(
              <Col sm={6} xl={4} key={data.id}>
                <div className="card-wrapper border rounded-3 checkbox-checked">
                  <H6 className="sub-title">{data.title}</H6>
                  {data.child.map((item)=>(
                  <FormGroup key={item.id} className={item.groupClass?item.groupClass:''} check>
                    <Input id={`check${item.id}`} type="checkbox" value='' defaultChecked={item.check?item.check:''} disabled={item.disabled?item.disabled:''}/>
                    <Label htmlFor={`check${item.id}`} check>{item.labelText}</Label>
                  </FormGroup>
                  ))}
                </div>
              </Col>
            ))}
            <Col sm={6} xl={12}>
              <div className="card-wrapper border rounded-3 checkbox-checked">
                <H6 className="sub-title">{Indeterminate}</H6>
                <FormGroup check>
                  <Input id="flexCheckIndeterminate" type="checkbox" value=''/>
                  <Label for="flexCheckIndeterminate" check>{IndeterminateCheckbox}</Label>
                </FormGroup>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
