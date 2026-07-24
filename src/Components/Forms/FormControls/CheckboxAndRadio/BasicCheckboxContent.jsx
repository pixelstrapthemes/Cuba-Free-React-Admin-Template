import { Fragment } from "react";
import { Col, FormGroup, Input, Label } from "reactstrap";
import { basicCheckboxData } from "../../../../Data/FormsData/FormControlsData";
import { H6 } from "../../../../AbstractElements";

export default function BasicCheckboxContent() {
  return (
    <Fragment>
        {basicCheckboxData.map((data)=>(
                 <Col md={12} key={data.id}>
                 <div className="card-wrapper border rounded-3 checkbox-checked">
                   <H6 className="sub-title">{data.title}</H6>
                   <div className="form-check-size">
                    {data.child.map((item)=>(
                      <FormGroup key={item.id} className="checkbox checkbox-dark mb-0" check inline>
                        <Input id={`inline-${item.id}`} type="checkbox" defaultChecked={item.check?item.check:''}/>
                        <Label for={`inline-${item.id}`} check> {item.text}</Label>
                      </FormGroup>
                    ))}
                   </div>
              </div>
            </Col>
            ))}
    </Fragment>
  )
}
