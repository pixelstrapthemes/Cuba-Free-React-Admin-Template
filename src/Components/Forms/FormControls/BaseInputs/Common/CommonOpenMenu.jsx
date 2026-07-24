import { Col, FormGroup, Input, Label } from "reactstrap";
import { OpenSelectMenu, WorksWithSelects } from "../../../../../Constant";

export default function CommonOpenMenu({inputId,colClass, options}) {
  return (
    <Col className={colClass}>
      <FormGroup floating>
        <Input type="select" id={inputId}>
          <option value="">{OpenSelectMenu}</option>
          {options.map((item, i)=>(
            <option key={i} value={i}>{item}</option>
          ))}
        </Input>
        <Label for={inputId}>{WorksWithSelects}</Label>
      </FormGroup>
    </Col>
  );
}
