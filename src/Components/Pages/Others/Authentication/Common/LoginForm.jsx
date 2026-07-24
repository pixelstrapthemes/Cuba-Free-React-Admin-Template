import { useState } from "react";
import { Link } from "react-router-dom";
import { Btn, H4, Image, P } from "../../../../../AbstractElements";
import { Col, Form, FormGroup, Input, Label } from "reactstrap";
import { EmailAddress, EnterEmailPassword, ForgotPassword, Password, RememberPassword, SignIn, SignInAccount } from "../../../../../Constant";
import SocialLinks from "./SocialLinks";
import { dynamicImage } from "../../../../../CommonComponent/CommonImage";

export default function LoginForm({logoClass}) {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const toggle = () => setPasswordVisible(!isPasswordVisible);
  const handleSubmit = (e)=>{
    e.preventDefault();
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("checkbox1").checked = "";
  }
  return (
    <div>
        <div>
            <Link className={`logo ${logoClass}`} to={`${process.env.PUBLIC_URL}/dashboard/default`}>
                <Image className="img-fluid for-light" src={dynamicImage(`logo/logo.png`)} alt="looginpage" body={true}/>
            </Link>
        </div>
        <div className="login-main"> 
            <Form className="theme-form" onSubmit={handleSubmit}>
                <H4>{SignInAccount}</H4>
                <P>{EnterEmailPassword}</P>
                <FormGroup>
                    <Col><Label>{EmailAddress}</Label></Col>
                    <Input type="email" id="email" required placeholder="Test@gmail.com"/>
                </FormGroup>
                <FormGroup>
                    <Col><Label>{Password}</Label></Col>
                    <div className="form-input position-relative">
                      <Input type={isPasswordVisible ? 'text' : 'password'} id="password" name="login[password]" required placeholder="*********"/>
                      <div className='show-hide' onClick={toggle}>
                      <span className={!isPasswordVisible ? 'show' : ''}></span>
                      </div>
                    </div>
                </FormGroup>
                <div className="mb-0 form-group">
                <div className="checkbox p-0">
                    <Input id="checkbox1" type="checkbox"/>
                    <Label className="text-muted" htmlFor="checkbox1">{RememberPassword}</Label>
                </div>
                <Link className="link" to={`${process.env.PUBLIC_URL}/auth/forget-password`}>{ForgotPassword}</Link>
                <div className="text-end mt-3">
                    <Btn color='primary' className="btn-block w-100">{SignIn}</Btn>
                </div>
                </div>
                <SocialLinks/>
            </Form>
        </div>
    </div>
  )
}
