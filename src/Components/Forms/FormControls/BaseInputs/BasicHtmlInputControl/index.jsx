import { Card, CardBody, Col, Form } from "reactstrap";
import { And, BasicHtmlEndParaggraph, BasicHtmlInputControlTitle, BasicHtmlParagraph1, Inputs, TextareaCodeText} from "../../../../../Constant";
import BasicHtmlInputBody from "./BasicHtmlInputBody";
import CardFooterSection from "../Common/CardFooterSection";
import CommonHeaderWithPara from "../../../../../CommonComponent/CommonHeaderWithPara";

export default function BasicHtmlInputControl() {
    const handleSubmit=(e)=>{
        e.preventDefault()
    }
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara heading={BasicHtmlInputControlTitle} 
            subTitle={<>{BasicHtmlParagraph1} <code>&lt;{Inputs}&gt;</code>s {And} <code>&lt;{TextareaCodeText}&gt;</code>{BasicHtmlEndParaggraph}</>}/>
        <Form className="theme-form" onSubmit={handleSubmit}>
          <CardBody className="custom-input">
            <BasicHtmlInputBody/>
          </CardBody>
          <CardFooterSection/>
        </Form>
      </Card>
    </Col>
  );
}
