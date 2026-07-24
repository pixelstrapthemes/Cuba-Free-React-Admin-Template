import { ButtonGroup, Card, CardBody, Col, Input, Label, Row } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { ActiveButtonCodeText, ActiveButtonEndText, Add, And, Attribute, CheckBoxButtonGroupTitle, DisabledCodeText1, DisabledCodeText2, DisabledNextText } from "../../../Constant";
import { checkBoxButtonData } from "../../../Data/ButtonsData/ButtonGroupData";
import { Btn } from "../../../AbstractElements";

export default function CheckBoxButtonGroup() {
  return (
    <Col sm={12}>
    <Card>
      <CommonHeader smallHeading={CheckBoxButtonGroupTitle} span={<>{Add} 
                <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}{And}<code>{DisabledCodeText1}</code> {DisabledNextText} <code>{DisabledCodeText2}</code> {Attribute}</>} />
      <CardBody className="btn-group-showcase">
        <Row>
          {checkBoxButtonData.map((item, index) => (
            <Col xl={6} sm={12} className={item.colClass ? item.colClass : ""} key={index}>
                <ButtonGroup className='btn-option'>
                  <Btn color={item.color}>
                    <div className={item.divClass}>
                      <Input id={item.id1} type='checkbox' />
                      <Label for={item.id1}>{item.title1}</Label>
                    </div>
                  </Btn>
                  <Btn color={item.color}>
                    <div className={item.divClass}>
                      <Input id={item.id2} type='checkbox' />
                      <Label for={item.id2}>{item.title2}</Label>
                    </div>
                  </Btn>
                </ButtonGroup>
            </Col>
          ))}
        </Row>
      </CardBody>
    </Card>
  </Col>
    )
}
