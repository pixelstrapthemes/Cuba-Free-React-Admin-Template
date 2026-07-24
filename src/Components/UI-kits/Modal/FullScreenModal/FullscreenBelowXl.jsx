import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { FullscreenBelowXlTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenBelowXl = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='primary-2x' outline={true} onClick={toggle}>
         {FullscreenBelowXlTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} modalFooter={true} title={FullscreenBelowXlTitle} bodyClass='dark-modal' modalClass='modal-fullscreen-xl-down'>
         <div className='large-modal-header'>
           <ChevronsRightIcon />
           <H6>{WebDesign} </H6>
         </div>
         <P className='modal-padding-space'>{WebDesignPara}</P>
         <ModalWebContent />
       </CommonModal>
     </Fragment>
   );
}
export default FullscreenBelowXl;
