import React, { Fragment, useState } from 'react';
import { Btn, H6, P } from '../../../../AbstractElements';
import { ScrollingContentTitle, ScrollingModalTitle } from '../../../../Constant';
import CommonModal from '../Common/CommonModal';
import { ArrowRightCircleIcon } from '../../../../CommonComponent/SvgIcons';
import { scrollingContentData } from '../../../../Data/UiKitsData/ModalData';

const ScrollingContent = () => {
    const [modal, setModal] = useState(false);
    const toggle = () => setModal(!modal);
   return (
     <Fragment>
       <Btn color='success' onClick={toggle}>
         {ScrollingContentTitle}
       </Btn>
       <CommonModal toggler={toggle} isOpen={modal} title={ScrollingModalTitle} modalFooter={true}>
         {scrollingContentData.map((data) => (
           <Fragment key={data.id}>
             <H6>{data.heading}</H6>
             {data.child.map((child) => (
               <div className={`d-flex ${child.margin}`} key={child.id}>
                 <div className='flex-shrink-0'>
                   <ArrowRightCircleIcon color='danger' className='svg-modal' />
                 </div>
                 <div className='flex-grow-1 ms-2'>
                   <P className={child.padding ? child.padding : ''}>{child.para}</P>
                 </div>
               </div>
             ))}
           </Fragment>
         ))}
       </CommonModal>
     </Fragment>
   );
}
export default ScrollingContent;
