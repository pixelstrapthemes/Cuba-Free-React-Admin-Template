import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { TooltipDirectionsTitle, TooltipOnTop } from '../../../Constant';
import { Btn, ToolTip } from '../../../AbstractElements';
import CommonTooltip from './CommonTooltip';
import { directionTooltipData } from '../../../Data/UiKitsData/TooltipData';

const ToolDirection = () => {
   const [positionTool, setPositionTool] = useState(false);
   const positionToggle = () => setPositionTool(!positionTool);
   return (
     <Col md={6}>
       <Card>
         <CommonHeaderWithPara heading={TooltipDirectionsTitle} subTitle={<>Use the <code>{"btn-*"}</code> to change dark background color and <code>{"data-bs-placement='*'"}</code> [top/right/bottom/left] to tooltip direction change.</>} />
         <CardBody>
           <div className='common-flex'>
             <Btn color='primary' className='mb-0 me-0' id='topTooltip'>
               {TooltipOnTop}
             </Btn>
             <ToolTip placement='top' isOpen={positionTool} target='topTooltip' toggle={positionToggle}>
               {TooltipOnTop}
             </ToolTip>
             {directionTooltipData.map((data) => (
               <CommonTooltip key={data.id} buttonTitle={data.title} toolTitle={data.title} buttonColor={data.color} id={data.id} placement={data.placement} />
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ToolDirection;
