import { Card, CardBody, Col, Input, Label, Row } from "reactstrap";
import { And, FormCheckInputText, FormCheckLabelText, ImagesCheckboxEndText, ImagesCheckboxTitle, UseTheText } from "../../../../Constant";
import { H6, Image } from "../../../../AbstractElements";
import { imageWithCheckboxData } from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function ImagesWithCheckbox() {
  return (
    <Col xs={12}>
    <Card>
        <CommonHeaderWithPara  heading={ImagesCheckboxTitle} 
            subTitle={<>{UseTheText} <code>{FormCheckInputText}</code> {And} <code>{FormCheckLabelText}</code> {ImagesCheckboxEndText}</>}/>
      <CardBody>
        <div className="main-img-checkbox">
          <Row className="g-3">
            {imageWithCheckboxData.map((data)=>(
              <Col xxl={3} sm={6} key={data.id}>
                <div className="card-wrapper border rounded-3 checkbox-checked">
                  <H6 className="sub-title">{data.title}</H6>
                  <div className="img-checkbox">
                    <Input className="main-img-cover" id={`img-check-${data.id}`} type="checkbox" defaultChecked={data.check?data.check:''} disabled={data.disabled?data.disabled:''}/>
                    <Label className="mb-0" for={`img-check-${data.id}`} check> 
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
