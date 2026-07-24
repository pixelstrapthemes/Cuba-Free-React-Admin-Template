import { CheckMeOut, EmailAddress, Password, SignIn } from '../../../../Constant';
import {Col, Form, FormGroup, Input, Label } from 'reactstrap';
import { Btn } from '../../../../AbstractElements';

const StaticBackdropForm = ({ toggle }) => {
  return (
    <Form className='row g-3'>
      <Col md={12}>
        <Label for='inputEmail4'>{EmailAddress}</Label>
        <Input id='inputEmail4' type='email' placeholder='Enter Your Email' />
      </Col>
      <Col md={12}>
        <Label for='inputPassword4'>{Password}</Label>
        <Input id='inputPassword4' type='password' placeholder='Enter Your Password' />
      </Col>
      <Col sm={12}>
        <FormGroup check>
          <Input id='gridCheck' type='checkbox' />
          <Label className='d-block mb-0' for='gridCheck'>
            {CheckMeOut}
          </Label>
        </FormGroup>
      </Col>
      <Col sm={12}>
        <Btn color='primary' onClick={toggle}>
          {SignIn}
        </Btn>
      </Col>
    </Form>
  );
};
export default StaticBackdropForm;
