import { Card, CardBody, Col, Input, InputGroup } from "reactstrap";
import { And, AriaLabelCodeText, ButtonsDropdownEndText, ButtonsWithDropdownsTitle, Dropdown, InputGroupCodeText, UseTheText } from "../../../../Constant";
import ButtonDropdownList from "./ButtonDropdownList";
import { buttonDropdownData1, buttonDropdownData2, buttonDropdownData3, buttonDropdownData4 } from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function ButtonsWithDropdowns() {
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={ButtonsWithDropdownsTitle}
            subTitle={<>{UseTheText} <code>{InputGroupCodeText}</code> {And} <code>{AriaLabelCodeText}</code> {ButtonsDropdownEndText}</>}/>
        <CardBody className="main-custom-form card-wrapper input-group-wrapper">
          <InputGroup>
            <ButtonDropdownList color='info' outline={true} title={Dropdown} divider={true} options={buttonDropdownData1}/>
            <Input type="text"/>
          </InputGroup>
          <InputGroup>
            <Input type="text"/>
            <ButtonDropdownList color='danger' outline={true} title={Dropdown} divider={true} options={buttonDropdownData2}/>
          </InputGroup>
          <InputGroup>
            <ButtonDropdownList color='secondary' title={Dropdown} divider={true} options={buttonDropdownData3}/>
            <Input type="text"/>
            <ButtonDropdownList color='primary' title={Dropdown} divider={true} options={buttonDropdownData4}/>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
