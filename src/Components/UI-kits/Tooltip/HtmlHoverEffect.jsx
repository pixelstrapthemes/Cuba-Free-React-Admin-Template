import React, { useState } from 'react';
import { HtmlHoverEffectTitle, NotificationsReceived } from '../../../Constant';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Btn, ToolTip } from '../../../AbstractElements';
import CommonTooltip from './CommonTooltip';
import { htmlHoverEffectData } from '../../../Data/UiKitsData/TooltipData';

const HtmlHoverEffect = () => {
   const [hoverTool, setHoverTool] = useState(false);
   const hoverToggle = () => setHoverTool(!hoverTool);
   return (
     <Col md={6}>
       <Card>
         <CommonHeaderWithPara heading={HtmlHoverEffectTitle} subTitle={<>Use the <code>{"bg-*-light"}</code> to change light background color and <code>{"data-bs-title"}</code> to the content under the HTML tag.</>} />
         <CardBody>
           <div className='common-flex'>
             <Btn color='bg-primary' className='bg-primary mb-0 me-0' id='hoverTooltip'>
               {NotificationsReceived}
             </Btn>
             <ToolTip placement='top' isOpen={hoverTool} target='hoverTooltip' toggle={hoverToggle}>
                <em>Thank</em> <u>you</u>
             </ToolTip>
             {htmlHoverEffectData.map((data) => (
               <CommonTooltip key={data.id} buttonClass={data.class} buttonTitle={data.buttonTitle} toolTitle={data.toolTitle} buttonColor={data.color} id={data.id} placement={data.placement} />
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default HtmlHoverEffect;
