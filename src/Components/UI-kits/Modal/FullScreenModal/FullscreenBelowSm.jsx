import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { ChevronsRightIcon } from '../../../../CommonComponent/SvgIcons';
import { FullscreenBelowSmTitle, WebDesign, WebDesignPara } from '../../../../Constant';
import ModalWebContent from './ModalWebContent';
import CommonModal from '../Common/CommonModal';

const FullscreenBelowSm = () => {
   const [modal, setModal] = useState(false);
   const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='info-2x' outline={true} onClick={toggle}>
         {FullscreenBelowSmTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} modalFooter={true} title={FullscreenBelowSmTitle} bodyClass='dark-modal' modalClass='modal-fullscreen-sm-down'>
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
export default FullscreenBelowSm;
