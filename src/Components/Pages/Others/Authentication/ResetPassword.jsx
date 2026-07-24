import { useState } from "react";
import { Link } from "react-router-dom";
import { Btn, H4, Image, P } from "../../../../AbstractElements";
import { Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { CreateAccount, CreateYourPassword, Done, DontHaveAccount, NewPassword, RememberPassword, RetypePassword } from "../../../../Constant";
import { dynamicImage } from "../../../../CommonComponent/CommonImage";

export default function ResetPassword() {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const toggle = () => setPasswordVisible(!isPasswordVisible);
  const handleSubmit = (e)=>{
    e.preventDefault();
  }
  return (
    <div className="page-wrapper">
      <Container fluid className="p-0">
        <Row>
          <Col xs={12}>     
            <div className="login-card login-dark">
              <div>
                <div>
                    <Link className='logo' to={`${process.env.PUBLIC_URL}/dashboard/default`}>
                        <Image className="img-fluid for-light" src={dynamicImage(`logo/logo.png`)} alt="looginpage" body={true}/>
                    </Link>
                </div>
                <div className="login-main"> 
                  <Form className="theme-form" onSubmit={handleSubmit}>
                    <H4>{CreateYourPassword}</H4>
                    <FormGroup>
                      <Col><Label>{NewPassword}</Label></Col>
                      <div className="form-input position-relative">
                        <Input type={isPasswordVisible ? 'text' : 'password'} id="password" name="login[password]" required placeholder="*********"/>
                        <div className='show-hide' onClick={toggle}>
                        <span className={!isPasswordVisible ? 'show' : ''}></span>
                        </div>
                      </div>
                    </FormGroup>
                    <FormGroup>
                      <Col><Label>{RetypePassword}</Label></Col>
                      <Input type={isPasswordVisible ? 'text' : 'password'} id="password" name="login[password]" required placeholder="*********"/>
                        <div className='show-hide' onClick={toggle}></div>
                    </FormGroup>
                    <FormGroup className="mb-0">
                      <div className="checkbox p-0">
                        <input id="checkbox1" type="checkbox"/>
                        <Label className="text-muted" htmlFor="checkbox1">{RememberPassword}</Label>
                      </div>
                      <Btn color='primary' className="btn-block w-100" type="submit">{Done}</Btn>
                    </FormGroup>
                    <P className="mt-4 mb-0">{DontHaveAccount}
                        <Link className="ms-2" to={``}>{CreateAccount}</Link>
                   </P>
                  </Form>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
