import React, { useState } from 'react';
import { PopoverDirectionTitle, PopoverOnTop, PopoverOnTopPara, PopoverOnTopTitle } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Card, CardBody, Col, Popover, PopoverBody, PopoverHeader } from 'reactstrap';
import { Btn } from '../../../AbstractElements';
import { popoverDirectionData } from '../../../Data/UiKitsData/PopoverData';
import CommonPopover from './CommonPopover';

const PopoverDirection = () => {
   const [popover, setPopover] = useState(false);
   const toggle = () => setPopover(!popover);
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={PopoverDirectionTitle} subTitle={<>Use the <code>{"data-bs-toggle='popover'"}</code> through popover directions above buttons.</>} />
         <CardBody className='common-flex popover-wrapper'>
           <Btn color='warning' className='example-popover mb-0 me-0' id='topPopover' onClick={toggle}>
             {PopoverOnTop}
           </Btn>
           <Popover isOpen={popover} target='topPopover' placement='top'>
             <PopoverHeader>{PopoverOnTopTitle}</PopoverHeader>
             <PopoverBody>{PopoverOnTopPara}</PopoverBody>
           </Popover>
           {popoverDirectionData.map((data) => (
             <CommonPopover key={data.id} btnTitle={data.buttonText} popoverHead={data.title} popoverBody={data.paragraph} btnColor={data.buttonColor} id={data.id} placement={data.placement} />
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default PopoverDirection;
