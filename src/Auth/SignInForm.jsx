import { useState } from "react";
import { Col, Form, FormGroup, Input, Label } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import SocialLinks from "../Components/Pages/Others/Authentication/Common/SocialLinks";
import { Btn, H4, Image, P } from "../AbstractElements";
import { EmailAddress, EnterEmailPassword, ForgotPassword, Password, RememberPassword, SignIn, SignInAccount } from "../Constant";
import { toast } from "react-toastify";
import { dynamicImage } from "../CommonComponent/CommonImage";

export default function SignInForm() {
  const history = useNavigate();
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState("test123@gmail.com");
  const [password, setPassword] = useState("Test@123");
  
  const toggle = () => setPasswordVisible(!isPasswordVisible);
  const handleSubmit = (e) => {
    e.preventDefault()
    if (email === "test123@gmail.com" && password === "Test@123") {
      toast.success("Login Success...!");
      history(`${process.env.PUBLIC_URL}/dashboard/default`);
      localStorage.setItem("login", JSON.stringify(true));
    } else {
      toast.error("Please Enter valid email or password...!");
    }
  };
  return (
    <div>
        <div>
            <Link className='logo' to={`${process.env.PUBLIC_URL}/dashboard/default`}>
                <Image className="img-fluid for-light" src={dynamicImage(`logo/logo.png`)} alt="looginpage" body={true}/>
            </Link>
        </div>
        <div className="login-main"> 
            <Form className="theme-form" onSubmit={handleSubmit}>
                <H4>{SignInAccount}</H4>
                <P>{EnterEmailPassword}</P>
                <FormGroup>
                    <Col><Label>{EmailAddress}</Label></Col>
                    <Input type="email" defaultValue={email} onChange={(event) => setEmail(event.target.value)}/>
                </FormGroup>
                <FormGroup>
                    <Col><Label>{Password}</Label></Col>
                    <div className="form-input position-relative">
                      <Input type={isPasswordVisible ? 'text' : 'password'} defaultValue={password} onChange={(event) => setPassword(event.target.value)} name="login[password]"/>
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
