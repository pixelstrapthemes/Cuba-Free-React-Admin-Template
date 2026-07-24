import { Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { Agreewith, AlreadyHaveAccount, CreateAccount, CreateAccountDetails, CreateYourAccount, EmailAddress, Password, PrivacyPolicy, SignIn, YourName } from "../../../../../Constant";
import SocialLinks from "./SocialLinks";
import { Btn, H4, Image, P } from "../../../../../AbstractElements";
import { Link } from "react-router-dom";
import { useState } from "react";
import { dynamicImage } from "../../../../../CommonComponent/CommonImage";

export default function RegisterForm({logoClass}) {
const [isPasswordVisible, setPasswordVisible] = useState(false);
const toggle = () => setPasswordVisible(!isPasswordVisible);
const handleSubmit = (e)=>{
    e.preventDefault();
    document.getElementById("name").value = "";
    document.getElementById("lastName").value = "";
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
                <H4>{CreateYourAccount}</H4>
                <P>{CreateAccountDetails}</P>
            <FormGroup>
                <Col><Label className='pt-0'>{YourName}</Label></Col>
              <Row className='g-2'>
                <Col xs={6}>
                  <Input type='text' id="name" required placeholder='First name' />
                </Col>
                <Col xs={6}>
                  <Input type='text' id="lastName" required placeholder='Last name' />
                </Col>
              </Row>
            </FormGroup>
            <FormGroup>
                <Col><Label>{EmailAddress}</Label></Col>
                <Input type='email' id="email" required placeholder='Test@gmail.com' />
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
            <FormGroup className='mb-0'>
              <div className='checkbox p-0'>
                <Input id='checkbox1' type='checkbox' />
                <Label className='text-muted' for='checkbox1'>{Agreewith}</Label>
                <a className='ms-2' href='#javascript'>{PrivacyPolicy}</a>
              </div>
              <Btn color='primary' className='btn-block w-100'>{CreateAccount}</Btn>
            </FormGroup>
            <SocialLinks logtext={AlreadyHaveAccount} btntext={SignIn}/>
            </Form>
        </div>
    </div>
  )
}
  
