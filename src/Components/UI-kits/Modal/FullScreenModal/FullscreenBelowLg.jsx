import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { FullscreenBelowLgTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenBelowLg = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='warning-2x' outline={true} onClick={toggle}>
         {FullscreenBelowLgTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} modalFooter={true} title={FullscreenBelowLgTitle} bodyClass='dark-modal' modalClass='modal-fullscreen-lg-down'>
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
export default FullscreenBelowLg;
