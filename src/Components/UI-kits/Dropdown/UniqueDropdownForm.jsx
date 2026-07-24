import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownToggle, FormGroup, Input, Label } from 'reactstrap';
import { DropdownForm, EmailAddress, Password, Remember, SignIn } from '../../../Constant';
import { Btn } from '../../../AbstractElements';

const UniqueDropdownForm = () => {
   const [dropdown, setDropdown] = useState(false);
   const dropdownToggle = () => setDropdown(!dropdown);
   return (
     <Dropdown isOpen={dropdown} toggle={dropdownToggle}>
       <DropdownToggle caret color='secondary'>{DropdownForm}</DropdownToggle>
       <DropdownMenu className='dropdown-menu p-4 form-wrapper dark-form'>
         <div className='mb-3'>
           <Label for='exampleDropdownFormEmail2'>{EmailAddress}</Label>
           <Input id='exampleDropdownFormEmail2' type='email' placeholder='email@example.com' />
         </div>
         <div className='mb-3'>
           <Label for='exampleDropdownFormPassword2'>{Password}</Label>
           <Input id='exampleDropdownFormPassword2' type='password' placeholder='Password' />
         </div>
         <div className='mb-3'>
           <FormGroup check>
             <Input id='dropdownCheck2' type='checkbox' />
             <Label className='f-14' for='dropdownCheck2'>
               {Remember}
             </Label>
           </FormGroup>
         </div>
         <Btn color='dark' type='submit' onClick={dropdownToggle}>
           {SignIn}
         </Btn>
       </DropdownMenu>
     </Dropdown>
   );
}
export default UniqueDropdownForm;
