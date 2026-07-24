import { Fragment } from "react";
import { Col, FormGroup, Input, Label } from "reactstrap";
import { basicRadioData } from "../../../../Data/FormsData/FormControlsData";
import { H6 } from "../../../../AbstractElements";

export default function BasicRadioContent() {
  return (
    <Fragment>
        {basicRadioData.map((data)=>(
                 <Col md={12} key={data.id}>
                 <div className="card-wrapper border rounded-3 checkbox-checked">
                   <H6 className="sub-title">{data.title}</H6>
                   <div className="form-check-size">
                    {data.child.map((item)=>(
                      <FormGroup key={item.id} className="radio radio-primary" check inline>
                        <Input id={`radioinline${item.id}`} type="radio" name="radio5" defaultChecked={item.check?item.check:''}/>
                        <Label className="mb-0" for={`radioinline${item.id}`} check> {item.text}</Label>
                      </FormGroup>
                    ))}
                   </div>
              </div>
            </Col>
            ))}
    </Fragment>
  )
}
