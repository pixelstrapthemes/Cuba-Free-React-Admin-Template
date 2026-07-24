import { Card, CardBody, Col, Input, Label, Row } from "reactstrap";
import { And, FormCheckInputText, FormCheckLabelText, ImagesCheckboxEndText, ImagesWithRadioTitle, UseTheText } from "../../../../Constant";
import { H6, Image } from "../../../../AbstractElements";
import { imageWithRadioData } from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function ImagesWithRadio() {
  return (
    <Col xs={12}>
    <Card>
        <CommonHeaderWithPara  heading={ImagesWithRadioTitle} 
            subTitle={<>{UseTheText} <code>{FormCheckInputText}</code> {And} <code>{FormCheckLabelText}</code> {ImagesCheckboxEndText}</>}/>
      <CardBody>
        <div className="main-img-checkbox">
          <Row className="g-3">
            {imageWithRadioData.map((data)=>(
              <Col xxl={3} sm={6} key={data.id}>
                <div className="card-wrapper border rounded-3 checkbox-checked">
                  <H6 className="sub-title">{data.title}</H6>
                  <div className="img-checkbox">
                    <Input className="main-img-cover" id={`img-radio-${data.id}`} type="radio" name="radio6" defaultChecked={data.check?data.check:''} disabled={data.disabled?data.disabled:''}/>
                    <Label className="mb-0" for={`img-radio-${data.id}`} check> 
                    <Image src={data.image} alt="images" /></Label>
                  </div>
                </div>
              </Col>
            ))}
            </Row>
          </div>
        </CardBody>
      </Card>
    </Col>
  )
}
