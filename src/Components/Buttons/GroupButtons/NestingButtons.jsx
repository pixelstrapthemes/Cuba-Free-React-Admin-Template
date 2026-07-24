import { ButtonGroup, Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import { Dropdown, Nesting, NestingSpanText } from "../../../Constant";
import { Btn } from "../../../AbstractElements";
import DropdownCommon from "../../../CommonComponent/DropdownCommon";
import { NestingDropdownList, nestingIconData } from "../../../Data/ButtonsData/ButtonGroupData";

export default function NestingButtons() {
  return (
    <Col lg={6}>
      <Card className="height-equal nesting-dropdown">
        <CommonHeader smallHeading={Nesting} span={NestingSpanText} />
        <CardBody className="btn-group-wrapper nesting-wrapper">
          <div className="m-b-30">
            <ButtonGroup>
              <Btn color="primary">
                <i className="fa fa-bold"></i>
              </Btn>
              <Btn color="secondary">
                <i className="fa fa fa-italic"></i>
              </Btn>
              <ButtonGroup>
                <DropdownCommon
                  color="light"
                  caret={true}
                  dropdownClass="1"
                  icon={false}
                  options={NestingDropdownList}
                  toggleTitle={Dropdown}
                />
              </ButtonGroup>
            </ButtonGroup>
          </div>
          {nestingIconData.map((list) => (
            <div className="m-b-30" key={list.id}>
              <ButtonGroup>
                {list.child.map((item) => (
                  <Btn color={item.color} size={item.size ? item.size : ""} key={item.id}>
                    <i className={`fa ${item.iconClass}`}></i>
                  </Btn>
                ))}
              </ButtonGroup>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
}
