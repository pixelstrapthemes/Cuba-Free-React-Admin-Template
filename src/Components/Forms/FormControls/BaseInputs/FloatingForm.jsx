import { useState } from "react";
import { Card, CardBody, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { CheckMeOut, EmailAddress, FloatingCodeText, FloatingEndText, FloatingFormTitle, Password, SignIn, UseTheText } from "../../../../Constant";
import { Btn } from "../../../../AbstractElements";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

export default function FloatingForm() {
    const [inputValue, setInputValue] = useState('')
    const handleSubmit=(e)=>{
        e.preventDefault()
        const empty = { password: '', email: '',checkbox:'' };
        setInputValue(empty);
    }
  return (
    <Col md={6}>
      <Card>
        <CommonHeaderWithPara heading={FloatingFormTitle} 
            subTitle={<>{UseTheText} <code>{FloatingCodeText}</code> {FloatingEndText} </>}/>
        <CardBody>
          <div className="card-wrapper border rounded-3">
            <Form className="floating-wrapper" onSubmit={handleSubmit}>
             <Row className="g-3">
              <Col xs={12}>
                <FormGroup floating>
                 <Input id="floatingInput22" type="email" placeholder="name@example.com" value={inputValue.email} onChange={(e)=> setInputValue(e.target.value)}/>
                 <Label htmlFor="floatingInput22">{EmailAddress}</Label>
                </FormGroup>
              </Col>
              <Col xs={12}>
               <FormGroup floating>
                <Input id="floatingPassword" type="password" placeholder="Password" value={inputValue.password} onChange={(e)=> setInputValue(e.target.value)}/>
                <Label htmlFor="floatingPassword">{Password}</Label>
               </FormGroup>
              </Col>
              <Col xs={12}>
                <FormGroup className="checkbox-checked" check>
                <Label htmlFor="gridCheck" check>
                    <Input id="gridCheck" type="checkbox" checked={inputValue.checkbox} onChange={(e)=> setInputValue(e.target.checked)}/>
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
  )
}
