import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { BasicButtonPara, BasicButtonTitle, BasicButtonTooltipTitle, BasicTooltipTitle, Button, ButtonNextPara, Href, InlineTooltipContent, LinkTooltipTitle, TooltipNextText, tooltip } from '../../../Constant';
import { Btn, H5, P, ToolTip } from '../../../AbstractElements';

const BasicTooltip = () => {
  const [state, setState] = useState({ tooltip1: false, tooltip2: false, tooltip3: false, });
  const toggleTooltip = (key) => { setState((prevState) => ({ ...prevState, [key]: !prevState[key], })); };
  const toggleTooltip1 = () => toggleTooltip('tooltip1');
  const toggleTooltip2 = () => toggleTooltip('tooltip2');
  const toggleTooltip3 = () => toggleTooltip('tooltip3');
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={BasicTooltipTitle} subTitle={<>Use the <code>{"data-bs-title"}</code> to change tooltip title and <code>{"data-bs-toggle"}</code> to add tooltip attribute.</>} />
         <CardBody>
           <Btn color='primary' className='example-popover mb-0 me-0' id='BasicButton'>
             {BasicButtonTitle}
           </Btn>
           <ToolTip placement='top' isOpen={state.tooltip1} target='BasicButton' toggle={toggleTooltip1}>
             {BasicButtonTooltipTitle}
           </ToolTip>
           <H5 className='mb-1 py-4 pb-0'>{InlineTooltipContent}</H5>
           <P className='mb-0'>
             {BasicButtonPara}
             <a className='txt-primary fw-bold' id='linkTooltip' href={Href}>
               {tooltip}
             </a>
             {TooltipNextText}
             <ToolTip placement='top' isOpen={state.tooltip2} target='linkTooltip' toggle={toggleTooltip2}>
               {LinkTooltipTitle}
             </ToolTip>
             <Btn color='success' className='text-white border-0 px-3 py-1 me-0 mb-0' id='buttonTool'>
               {Button}
             </Btn>
             {ButtonNextPara}
             <ToolTip placement='top' isOpen={state.tooltip3} target='buttonTool' toggle={toggleTooltip3}>
               {Button}
             </ToolTip>
           </P>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BasicTooltip;
