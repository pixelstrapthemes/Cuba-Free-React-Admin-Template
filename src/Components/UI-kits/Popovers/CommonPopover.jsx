import React, { Fragment, useState } from 'react';
import { Popover, PopoverBody, PopoverHeader } from 'reactstrap';
import { Btn } from '../../../AbstractElements';

const CommonPopover = ({btnColor,btnTitle,id, popoverHead, popoverBody,placement, offset, trigger }) => {
    const [popover, setPopover] = useState(false);
    const toggle = () => setPopover(!popover);
   return (
     <Fragment>
       <Btn color={btnColor} className='example-popover mb-0 me-0' id={`popover-${id}`}>
         {btnTitle}
       </Btn>
       <Popover isOpen={popover} placement={placement} target={`popover-${id}`} toggle={toggle} trigger={trigger} offset={offset}>
         <PopoverHeader>{popoverHead}</PopoverHeader>
         <PopoverBody>{popoverBody}</PopoverBody>
       </Popover>
     </Fragment>
   );
}
export default CommonPopover;
