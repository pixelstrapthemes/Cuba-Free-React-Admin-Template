import { Col, FormGroup, Input, Label } from "reactstrap";
import { BorderedCheckboxTitle, PrimaryCheckbox, SecondaryCheckbox, SuccessCheckbox } from "../../../../Constant";
import { H6 } from "../../../../AbstractElements";

export default function BorderedCheckbox() {
  return (
    <Col xl={4} sm={6}>
      <div className="card-wrapper border rounded-3 h-100 checkbox-checked">
        <H6 className="sub-title">{BorderedCheckboxTitle}</H6>
        <FormGroup className="checkbox checkbox-primary mb-0" check>
          <Input id="checkbox-primary-1" type="checkbox" defaultChecked />
          <Label for="checkbox-primary-1" check>{PrimaryCheckbox}</Label>
        </FormGroup>
        <FormGroup className="checkbox checkbox-secondary mb-0" check>
          <Input id="checkbox-secondary" type="checkbox" />
          <Label for="checkbox-secondary" check> {SecondaryCheckbox}</Label>
        </FormGroup>
        <FormGroup className="checkbox checkbox-success mb-0" check>
          <Input id="checkbox-primary" type="checkbox" />
          <Label for="checkbox-primary" check>{SuccessCheckbox}</Label>
        </FormGroup>
      </div>
    </Col>
  );
}
