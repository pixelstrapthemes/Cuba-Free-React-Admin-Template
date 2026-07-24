import { Card, CardBody, Col, Form, Input, Label, Row } from "reactstrap";
import { FlatInputStyleEndText, FlatInputStyleTitle, MultiplePaintingTitle, PleaseComments, RomanNumberTitle, SquareButtonCodeText, UseTheText } from "../../../../Constant";
import CommonSelectDropdown from "./Common/CommonSelectDropdown";
import { multiplePaintingFlatData, romanFlatInputData } from "../../../../Data/FormsData/FormControlsData";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function FlatInputStyle() {
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={FlatInputStyleTitle} subTitle={<>{UseTheText} <code>{SquareButtonCodeText}</code> {FlatInputStyleEndText}</>}/>
        <Form className="theme-form dark-inputs">
          <CardBody>
            <Row>
              <CommonSelectDropdown title={RomanNumberTitle} inputClass='btn-square digits' options={romanFlatInputData}/>
            </Row>
            <Row>
              <CommonSelectDropdown title={MultiplePaintingTitle} options={multiplePaintingFlatData} inputClass='btn-square digits' multiple={true} optionClass='rounded-0'/>
            </Row>
            <Row>
              <Col>
                <div>
                  <Label htmlFor="exampleFormControlTextarea14">{PleaseComments}</Label>
                  <Input type="textarea" className="btn-square" id="exampleFormControlTextarea14" rows="3"></Input>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Form>
      </Card>
    </Col>
  );
}
