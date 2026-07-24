import { Col, FormGroup, Input, Label } from "reactstrap";
import { iconRadioData } from "../../../../Data/FormsData/FormControlsData";
import { H6, LI, UL } from "../../../../AbstractElements";
import { IconsRadioTitle } from "../../../../Constant";

export default function IconsRadio() {
  return (
    <Col xl={4} sm={12} className="order-xl-0 order-sm-1">
      <div className="card-wrapper border rounded-3 h-100 checkbox-checked">
        <H6 className="sub-title">{IconsRadioTitle}</H6>
        <FormGroup className="radio radio-primary ps-0" check>
          <UL className="flex-row radio-wrapper dark-radio-icon">
            {iconRadioData.map((data) => (
              <LI key={data.id}>
                <Input
                  id={`radio${data.id}`}
                  type="radio"
                  name="radio2"
                  value="option2"
                  defaultChecked={data.check ? data.check : ""}
                />
                <Label htmlFor={`radio${data.id}`} check>
                  <i className={`fa fa-${data.icon}`}></i>
                  <span>{data.text}</span>
                </Label>
              </LI>
            ))}
          </UL>
        </FormGroup>
      </div>
    </Col>
  );
}
