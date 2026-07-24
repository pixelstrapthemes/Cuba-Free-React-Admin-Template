import React, { useState } from 'react';
import { Card, CardBody, Col, Modal, ModalBody } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { CubaLogin, CubaLoginPara, StaticBackdropModalPara, StaticBackdropModalTitle } from '../../../Constant';
import { Btn, H3, P } from '../../../AbstractElements';
import StaticBackdropForm from './Common/StaticBackdropForm';

const StaticBackdropModal = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Col xl={4}>
       <Card>
         <CommonHeaderWithPara heading={StaticBackdropModalTitle} subTitle={StaticBackdropModalPara} />
         <CardBody>
           <Btn color='primary' onClick={toggle}>
             {StaticBackdropModalTitle}
           </Btn>
           <Modal isOpen={modal} toggle={toggle}>
             <ModalBody className='dark-sign-up social-profile text-start'>
               <div className='modal-toggle-wrapper'>
                 <H3>{CubaLogin}</H3>
                 <P>{CubaLoginPara}</P>
                 <StaticBackdropForm toggle={toggle}/>
               </div>
             </ModalBody>
           </Modal>
         </CardBody>
       </Card>
     </Col>
   );
}
export default StaticBackdropModal;
