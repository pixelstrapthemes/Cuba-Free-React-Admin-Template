import { Card, CardBody, Col, Input } from "reactstrap";
import { Creativity, FormSelectCodeText, HobbiesTitle, KhoKho, ReadingBooks, SelectSizeCodeText2, SelectSizingTitle } from "../../../../Constant";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function SelectSizing() {
 const SelectSizingParagraph = 'to trigger the custom styles. You may also choose from small and large custom selects to match our similarly sized text inputs. class:-';

  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={SelectSizingTitle} subTitle={<><code>{FormSelectCodeText}</code> {SelectSizingParagraph} <code>{SelectSizeCodeText2}</code>.</>}/>
        <CardBody>
          <Input type="select" name="select" bsSize='sm'>
            <option value="">{HobbiesTitle} </option>
            <option value="1">{KhoKho}</option>
            <option value="2">{ReadingBooks}</option>
            <option value="3">{Creativity}</option>
          </Input>
        </CardBody>
      </Card>
    </Col>
  );
}
