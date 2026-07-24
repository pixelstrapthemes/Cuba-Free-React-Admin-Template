import { ButtonGroup, Card, CardBody, Col } from "reactstrap";
import CommonHeader from "../../../CommonComponent/CommonHeader";
import {
  ButtonsTitle,
  Dropdown,
  Vertical,
  VerticalSpanText,
} from "../../../Constant";
import { Btn } from "../../../AbstractElements";
import DropdownCommon from "../../../CommonComponent/DropdownCommon";
import { VerticalDropdownList } from "../../../Data/ButtonsData/ButtonGroupData";

export default function VerticalButtons() {
  return (
    <Col lg={6}>
      <Card className="height-equal">
        <CommonHeader smallHeading={Vertical} span={VerticalSpanText} />
        <CardBody className="btn-group-wrapper vertical-group-wrapper">
          <ButtonGroup vertical>
            <Btn color="primary">{ButtonsTitle}</Btn>
            <Btn color="secondary">{ButtonsTitle}</Btn>
            <ButtonGroup>
              <DropdownCommon
                color="success"
                caret={true}
                  dropdownClass="1"
                icon={false}
                options={VerticalDropdownList}
                toggleTitle={Dropdown}
              />
            </ButtonGroup>
            <Btn color="info">{ButtonsTitle}</Btn>
            <Btn color="warning">{ButtonsTitle}</Btn>
            <ButtonGroup>
              <DropdownCommon
                color="danger"
                caret={true}
                  dropdownClass="1"
                icon={false}
                options={VerticalDropdownList}
                toggleTitle={Dropdown}
              />
            </ButtonGroup>
            <ButtonGroup>
              <DropdownCommon
                color="light"
                caret={true}
                  dropdownClass="1"
                icon={false}
                options={VerticalDropdownList}
                toggleTitle={Dropdown}
              />
            </ButtonGroup>
          </ButtonGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
