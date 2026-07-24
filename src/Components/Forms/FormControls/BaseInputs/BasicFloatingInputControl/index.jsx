import { Card, CardBody, Col, Form, Row } from "reactstrap";
import {
  And,
  BasicFloatingInputControlTitle,
  BasicHtmlEndParaggraph,
  BasicHtmlParagraph1,
  Inputs,
  TextareaCodeText,
} from "../../../../../Constant";
import BasicFloatingInputBody from "./BasicFloatingInputBody";
import CardFooterSection from "../Common/CardFooterSection";
import CommonHeaderWithPara from "../../../../../CommonComponent/CommonHeaderWithPara";

export default function BasicFloatingInputControl() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <Col xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={BasicFloatingInputControlTitle}
          subTitle={
            <>
              {BasicHtmlParagraph1} <code>&lt;{Inputs}&gt;</code>s {And}{" "}
              <code>&lt;{TextareaCodeText}&gt;</code>
              {BasicHtmlEndParaggraph}
            </>
          }
        />
        <Form className="theme-form main-floating-form" onSubmit={handleSubmit}>
          <CardBody className="custom-input">
            <Row>
              <BasicFloatingInputBody />
            </Row>
          </CardBody>
          <CardFooterSection />
        </Form>
      </Card>
    </Col>
  );
}
