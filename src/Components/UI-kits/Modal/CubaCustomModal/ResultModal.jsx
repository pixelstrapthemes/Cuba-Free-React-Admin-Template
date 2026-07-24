import React, { useState } from 'react';
import StaticBackdropForm from '../Common/StaticBackdropForm';
import { Col, Modal, ModalBody } from 'reactstrap';
import CommonDotGroup from './CommonDotGroup';
import CommonModalHeading from './CommonModalHeading';
import { ClickOut, CubaLogin, CubaLoginPara, ResultModalPara, ResultModalTitle1, ResultModalTitle2 } from '../../../../Constant';
import { Btn, H3, Image, P } from '../../../../AbstractElements';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';

const ResultModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
   return (
     <Col xl={4} md={6} className='custom-alert text-center'>
       <div className='card-wrapper border rounded-3 h-100'>
         <div className='cuba-demo-img'>
           <CommonDotGroup />
           <CommonModalHeading title1={ResultModalTitle1} title2={ResultModalTitle2} para={ResultModalPara} />
           <div className='overflow-hidden'>
             <Image className='img-fluid' src={`${dynamicImage(`alert/learning.png`)}`} alt='learning' />
             <Btn color='primary' className='mx-auto mt-3' onClick={toggle}>
               {ClickOut}
             </Btn>
           </div>
           <Modal isOpen={modal} toggle={toggle} centered>
             <ModalBody className='dark-sign-up social-profile text-start'>
               <div className='modal-toggle-wrapper'>
                 <H3>{CubaLogin}</H3>
                 <P>{CubaLoginPara}</P>
                 <StaticBackdropForm toggle={toggle} />
               </div>
             </ModalBody>
           </Modal>
         </div>
       </div>
     </Col>
   );
}
export default ResultModal;
