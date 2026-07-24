import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { FullscreenBelowMdTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenBelowMd = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='success-2x' outline={true} onClick={toggle}>
         {FullscreenBelowMdTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} modalFooter={true} title={FullscreenBelowMdTitle} bodyClass='dark-modal' modalClass='modal-fullscreen-md-down'>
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
export default FullscreenBelowMd;
