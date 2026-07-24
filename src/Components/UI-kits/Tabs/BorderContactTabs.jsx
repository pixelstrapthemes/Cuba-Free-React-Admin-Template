import React from 'react';
import { CardBody, Form, Input, Label } from 'reactstrap';
import { EmailAddress, ExampleTextarea } from '../../../Constant';

const BorderContactTabs = () => {
   return (
     <CardBody className='px-0 pb-0'>
       <Form>
         <div className='mb-3'>
           <Label>{EmailAddress}</Label>
           <Input type='email' placeholder='youremail@gmail.com' />
         </div>
         <div className='mb-0'>
           <Label>{ExampleTextarea}</Label>
           <Input type='textarea' rows='3'></Input>
         </div>
       </Form>
     </CardBody>
   );
}
export default BorderContactTabs;
