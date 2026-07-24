import { Col,Card, CardBody,} from "reactstrap";
import { AndNotText, FormControlCodeText, FormSelectCodeText,SelectCodeText,ValidationFormTitle, ValidationParagraph2, } from "../../../../../Constant";
import CommonHeaderWithPara from "../../../../../CommonComponent/CommonHeaderWithPara";
import FormCard from "./FormCard";

export default function ValidationForm() {
const ValidationParagraph1 = 'Custom feedback styles apply custom colors, borders, focus styles, and background icons to better communicate feedback. Background icons for';

  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={ValidationFormTitle} subTitle={<>{ValidationParagraph1} 
            <code>&lt;{SelectCodeText}&gt;</code>{ValidationParagraph2} <code>{FormSelectCodeText}</code> 
            {AndNotText} <code>{FormControlCodeText}</code> </>}/>
        <CardBody>
          <FormCard/>
        </CardBody>
      </Card>
    </Col>
  );
}
