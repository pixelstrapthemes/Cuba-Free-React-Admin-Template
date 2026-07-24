import React, { Fragment, useState } from 'react';
import { Btn } from '../../../../AbstractElements';
import { CubaModalTitle, CubaSignUp } from '../../../../Constant';
import { Modal, ModalBody, ModalHeader } from 'reactstrap';
import CubaModalForm from './CubaModalForm';

const CubaModal = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='primary' onClick={toggle} id='openCubaModal'>
         {CubaModalTitle}
       </Btn>
       <Modal isOpen={modal} toggle={toggle} id='openCubaModal'>
         <div className='modal-toggle-wrapper social-profile text-start dark-sign-up'>
           <ModalHeader className='justify-content-center border-0'>{CubaSignUp}</ModalHeader>
           <ModalBody>
             <CubaModalForm toggle={toggle}/>
           </ModalBody>
         </div>
       </Modal>
     </Fragment>
   );
}
export default CubaModal;
