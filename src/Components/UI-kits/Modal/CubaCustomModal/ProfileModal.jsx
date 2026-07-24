import React, { useState } from 'react';
import { Col, Modal } from 'reactstrap';
import { ClickOut,ProfileModalPara,ProfileModalTitle1, ProfileModalTitle2 } from '../../../../Constant';
import CommonDotGroup from './CommonDotGroup';
import { Btn, Image } from '../../../../AbstractElements';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';
import CommonModalHeading from './CommonModalHeading';
import ProfileModalCard from '../../../../CommonComponent/ProfileModalCard';

const ProfileModal = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Col xl={4} md={6} className='custom-alert text-center'>
       <div className='card-wrapper border rounded-3 h-100'>
         <div className='cuba-demo-img'>
           <CommonDotGroup />
           <CommonModalHeading title1={ProfileModalTitle1} title2={ProfileModalTitle2} para={ProfileModalPara} />
           <div className='overflow-hidden'>
             <Image className='img-fluid' src={`${dynamicImage(`alert/social.png`)}`} alt='social' />
             <Btn color='primary' className='mx-auto mt-3' onClick={toggle}>
               {ClickOut}
             </Btn>
           </div>
           <Modal isOpen={modal} toggle={toggle} centered>
            <ProfileModalCard cardClass='mb-0'/>
           </Modal>
          </div>
      </div>
     </Col>
   );
}
export default ProfileModal;
