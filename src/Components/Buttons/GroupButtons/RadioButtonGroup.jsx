import {
  ButtonGroup,
  Card,
  CardBody,
  Col,
  Input,
  Label,
  Row,
} from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { Btn } from "../../../AbstractElements";
import { radioButtonData } from "../../../Data/ButtonsData/ButtonGroupData";
import {
  ActiveButtonCodeText,
  ActiveButtonEndText,
  Add,
  And,
  Attribute,
  DisabledCodeText1,
  DisabledCodeText2,
  DisabledNextText,
  RadioButtonGroupTitle,
} from "../../../Constant";

export default function RadioButtonGroup() {
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader
          smallHeading={RadioButtonGroupTitle}
          span={
            <>
              {Add}
              <code>{ActiveButtonCodeText}</code> {ActiveButtonEndText}
              {And}
              <code>{DisabledCodeText1}</code> {DisabledNextText}{" "}
              <code>{DisabledCodeText2}</code> {Attribute}
            </>
          }
        />
        <CardBody className="btn-group-showcase main-radio-group">
          <Row>
            {radioButtonData.map((item, index) => (
              <Col
                xxl={4}
                md={6}
                sm={12}
                className={item.colClass ? item.colClass : ""}
                key={index}
              >
                <div className="btn-radio">
                  <ButtonGroup>
                    <Btn color={item.color}>
                      <div className={item.divClass}>
                        <Input
                          id={item.id1}
                          type="radio"
                          name={item.name}
                          value="option1"
                        />
                        <Label for={item.id1}>{item.title1}</Label>
                      </div>
                    </Btn>
                    <Btn color={item.color} active>
                      <div className={item.divClass}>
                        <Input
                          id={item.id2}
                          type="radio"
                          name={item.name}
                          value="option1"
                          defaultChecked
                        />
                        <Label for={item.id2}>{item.title2}</Label>
                      </div>
                    </Btn>
                  </ButtonGroup>
                </div>
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
}
