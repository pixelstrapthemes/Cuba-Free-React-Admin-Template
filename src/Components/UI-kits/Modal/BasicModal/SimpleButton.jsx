import React, { Fragment, useState } from 'react';
import { Btn, H4, Image, P } from '../../../../AbstractElements';
import { SimpleButtonHeader1, SimpleButtonHeader2, SimpleButtonPara, SimpleButtonStrongHead, SimpleButtonText, SimpleButtonTitle } from '../../../../Constant';
import { Modal, ModalBody } from 'reactstrap';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';
import { ArrowRight } from 'react-feather';

const SimpleButton = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
  return (
    <Fragment>
      <Btn color='secondary' onClick={toggle}>
        {SimpleButtonTitle}
      </Btn>
      <Modal isOpen={modal} toggle={toggle}>
        <ModalBody>
          <div className='modal-toggle-wrapper'>
            <H4>
              {SimpleButtonHeader1}
              <strong className='txt-danger'>{SimpleButtonStrongHead}</strong>
              {SimpleButtonHeader2}
            </H4>
            <div className='modal-img'>
              <Image src={`${dynamicImage(`gif/online-shopping.gif`)}`} alt='online-shopping' />
            </div>
            <P className='text-sm-center'>{SimpleButtonPara}</P>
            <Btn color='primary' className='d-flex align-items-center gap-2 text-light ms-auto' onClick={toggle}>
              {SimpleButtonText} <ArrowRight/>
            </Btn>
          </div>
        </ModalBody>
      </Modal>
    </Fragment>
  );
};
export default SimpleButton;
