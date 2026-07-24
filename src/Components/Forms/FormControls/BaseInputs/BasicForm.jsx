import { Card, CardBody, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { And, BasicFormEndText, BasicFormTitle, CheckMeOut, EmailAddress, FormControlCodeText, FormLabelCodeText, Password, SignIn, UseTheText } from "../../../../Constant";
import { Btn } from "../../../../AbstractElements";
import { useState } from "react";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function BasicForm() {
    const [inputValue, setInputValue] = useState('')
    const handleSubmit=(e)=>{
        e.preventDefault()
        const empty = { password: '', email: '',checkbox:'' };
        setInputValue(empty);
    }
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={BasicFormTitle} 
            subTitle={<>{UseTheText} <code>{FormLabelCodeText}</code> {And} <code>{FormControlCodeText}</code> {BasicFormEndText}</>}/>
        <CardBody>
          <div className="card-wrapper border rounded-3">
            <Form onSubmit={handleSubmit}>
             <Row className="g-3">
              <Col md={12}>
                <Label for="inputEmail4">{EmailAddress}</Label>
                <Input id="inputEmail4" type="email" placeholder="Enter Your Email" value={inputValue.email} onChange={(e)=> setInputValue(e.target.value)}/>
              </Col>
              <Col md={12}>
                <Label for="inputPassword4">{Password}</Label>
                <Input id="inputPassword4" type="password" placeholder="Enter Your Password" value={inputValue.password} onChange={(e)=> setInputValue(e.target.value)}/>
              </Col>
              <Col xs={12}>
                <FormGroup className="checkbox-checked" check>
                <Label for="gridCheck1" check>
                    <Input id="gridCheck1" type="checkbox" checked={inputValue.checkbox} onChange={(e)=> setInputValue(e.target.checked)}/>
                    {CheckMeOut}</Label>
                </FormGroup>
              </Col>
              <Col xs={12}>
                <Btn color='primary' type="submit">{SignIn}</Btn>
              </Col>
              </Row>
            </Form>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
}
