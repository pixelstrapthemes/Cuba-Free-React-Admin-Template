import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { ColoredTooltipTitle, Primary } from '../../../Constant';
import { Btn, ToolTip } from '../../../AbstractElements';
import { coloredTooltipData } from '../../../Data/UiKitsData/TooltipData';
import CommonTooltip from './CommonTooltip';

const ColoredTooltip = () => {
   const [primaryTool, setPrimaryTool] = useState(false);
   const primaryToggle = () => setPrimaryTool(!primaryTool);
   return (
     <Col md={6}>
       <Card>
         <CommonHeaderWithPara heading={ColoredTooltipTitle} subTitle={<>Use the <code>{"btn- *"}</code> to change dark background color and <code>{"data-bs-placement='*'"}</code> to tooltip positions change.</>} />
         <CardBody>
           <div className='common-flex'>
             <Btn color='primary' className='mb-0 me-0' id='toolPrimary'>
               {Primary}
             </Btn>
             <ToolTip placement='top' isOpen={primaryTool} target='toolPrimary' toggle={primaryToggle}>
               {Primary}
             </ToolTip>
             {coloredTooltipData.map((data) => (
               <CommonTooltip key={data.id} buttonTitle={data.title} toolTitle={data.title} buttonColor={data.color} buttonClass={data.class} id={data.id} placement={data.placement} />
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ColoredTooltip;
