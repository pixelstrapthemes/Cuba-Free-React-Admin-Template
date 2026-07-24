import { Fragment } from "react";
import { H6 } from "../../../../AbstractElements";
import { inlineInputTypesData } from "../../../../Data/FormsData/FormControlsData";
import { Col, FormGroup, Input, Label } from "reactstrap";

export default function InlineCheckboxRadio() {
  return (
    <Fragment>
      {inlineInputTypesData.map((data) => (
        <Col md={6} xl={4} key={data.id}>
          <div className="card-wrapper border rounded-3 checkbox-checked">
            <H6 className="sub-title">{data.title}</H6>
            <div className="form-check-size rtl-input">
              {data.child.map((item) => (
                <FormGroup key={item.id} check inline>
                  <Input className="me-2" id={`inline${item.id}`} type={item.type} name={item.name ? item.name : ""}
                     disabled={item.disabled ? item.disabled : ""} defaultChecked={item.check ? item.check : ""} />
                  <Label for={`inline${item.id}`} check>
                    {item.text}
                  </Label>
                </FormGroup>
              ))}
            </div>
          </div>
        </Col>
      ))}
    </Fragment>
  );
}
