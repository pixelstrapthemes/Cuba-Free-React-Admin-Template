import { Col, Form, FormFeedback, FormGroup, Input, Label, Row } from 'reactstrap';
import { CheckboxText, EmailAddress, FirstName, LastName, LooksGood, SignUp } from '../../../../Constant';
import { Btn } from '../../../../AbstractElements';

const  CubaModalForm = () => {
  const handleSubmit = (e) =>{
    e.preventDefault();
  }
   return (
     <Form className='needs-validation' onSubmit={handleSubmit}>
      <Row className='g-3'>
       <Col md={6}>
         <Label for='validationCustom01'>{FirstName}</Label>
         <Input id='validationCustom01' type='text' placeholder='Enter your name' required />
         <FormFeedback valid>{LooksGood}</FormFeedback>
       </Col>
       <Col md={6}>
         <Label for='validationCustom02'>{LastName}</Label>
         <Input id='validationCustom02' type='text' placeholder='Enter your surname' required />
         <FormFeedback valid>{LooksGood}</FormFeedback>
       </Col>
       <Col md={12}>
         <div className='mb-3'>
           <Label for='exampleFormControlInput1'>{EmailAddress}</Label>
           <Input id='exampleFormControlInput1' type='email' placeholder='cubatheme@gmail.com' />
         </div>
       </Col>
       <Col md={12}>
         <FormGroup className='mb-3' check>
           <Input id='flexCheckDefault' type='checkbox' value='' />
           <Label className='d-block mb-0' for='flexCheckDefault'>
             {CheckboxText}
           </Label>
         </FormGroup>
         <Btn color='primary' type='submit'>
           {SignUp}
         </Btn>
       </Col>
      </Row>
     </Form>
   );
}
export default CubaModalForm;
