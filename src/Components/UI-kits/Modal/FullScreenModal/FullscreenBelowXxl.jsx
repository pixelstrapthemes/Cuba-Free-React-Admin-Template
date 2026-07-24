import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { FullscreenBelowXxlTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenBelowXxl = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='danger-2x' outline={true} onClick={toggle}>
         {FullscreenBelowXxlTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} title={FullscreenBelowXxlTitle} modalFooter={true} bodyClass='dark-modal' modalClass='modal-fullscreen-xxl-down'>
         <div className='large-modal-header'>
           <ChevronsRightIcon />
           <H6>{WebDesign}</H6>
         </div>
         <P className='modal-padding-space'>{WebDesignPara}</P>
         <ModalWebContent />
       </CommonModal>
     </Fragment>
   );
}
export default FullscreenBelowXxl;
