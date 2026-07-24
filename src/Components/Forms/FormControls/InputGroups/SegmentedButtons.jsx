import { Card, CardBody, Col, Input, InputGroup } from "reactstrap";
import { DropdownCodeText, Info, Secondary, SegmentedButtonsParagraph1, SegmentedButtonsTitle, Versions} from "../../../../Constant";
import { Btn } from "../../../../AbstractElements";
import ButtonDropdownList from "./ButtonDropdownList";
import { segmentedButtonsData1, segmentedButtonsData2,} from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function SegmentedButtons() {
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={SegmentedButtonsTitle}
          subTitle={<> {SegmentedButtonsParagraph1} <code>{DropdownCodeText}</code> {Versions}.</>}/>
        <CardBody className="main-segment-btn card-wrapper input-group-wrapper">
          <InputGroup>
            <Btn color="info" outline> {Info}</Btn>
            <ButtonDropdownList color="info" split={true} span={true} divider={true} options={segmentedButtonsData1}/>
            <Input type="text" />
          </InputGroup>
          <InputGroup>
            <Input type="text" />
            <Btn color="secondary" outline>{Secondary}</Btn>
            <ButtonDropdownList color="secondary" split={true} span={true} divider={true} options={segmentedButtonsData2}/>
          </InputGroup>
        </CardBody>
      </Card>
    </Col>
  );
}
