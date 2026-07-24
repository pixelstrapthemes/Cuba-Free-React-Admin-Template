import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { FilledTooltipTitle, TooltipPrimary } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Btn, ToolTip } from '../../../AbstractElements';
import { filledTooltipData } from '../../../Data/UiKitsData/TooltipData';
import CommonTooltip from './CommonTooltip';

const FilledTooltip = () => {
   const [filledTool, setFilledTool] = useState(false);
   const filledToggle = () => setFilledTool(!filledTool);
   return (
     <Col md={6}>
       <Card>
         <CommonHeaderWithPara heading={FilledTooltipTitle} subTitle={<>Tooltip in hover effect through fill dark color. <code>{"[.btn-outline-*]"}</code>. and <code>{"data-bs-title"}</code> to the content under the HTML Tag.</>} />
         <CardBody className='fill-tooltip'>
           <div className='common-flex'>
             <Btn color='outline-primary' className='mb-0 me-0' id='filledTooltip'>
               {TooltipPrimary}
             </Btn>
             <ToolTip placement='top' isOpen={filledTool} target='filledTooltip' toggle={filledToggle}>
               {TooltipPrimary}
             </ToolTip>
             {filledTooltipData.map((data) => (
               <CommonTooltip key={data.id} buttonTitle={data.title} toolTitle={data.title} buttonColor={data.color} id={data.id} placement={data.placement} />
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default FilledTooltip;
