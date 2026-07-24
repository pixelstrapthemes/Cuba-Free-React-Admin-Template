import React, { Fragment, useState } from 'react';
import { FullScreenModalTitle, FullscreenModalTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import { Btn, H6, P } from '../../../../AbstractElements';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenModalButton = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='secondary-2x' outline={true} onClick={toggle}>{FullscreenModalTitle}</Btn>
       <CommonModal toggler={toggle} isOpen={modal} modalFooter={true} title={FullScreenModalTitle} bodyClass='dark-modal' modalClass='modal-fullscreen'>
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
export default FullscreenModalButton;
