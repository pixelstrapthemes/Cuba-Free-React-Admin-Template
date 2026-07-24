import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AccurateText, AdditionText, DeletedText, InlineMark, InlinePara, InlineText1, InlineTitle,  ItalicText,  SmallText, StrongText, Text,  UnderLineText } from '../../../Constant';
import { P } from '../../../AbstractElements';

const InlineText = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={InlineTitle} subTitle={InlinePara} />
         <CardBody>
           <div className='d-flex flex-column gap-2'>
             <P className='mb-0'>
               {InlineText1}
               <mark>{InlineMark}</mark> {Text}
             </P>
             <P className='mb-0'>
               <del>{DeletedText}</del>
             </P>
             <P className='mb-0'>
               <s>{AccurateText}</s>
             </P>
             <P className='mb-0'>
               <ins>{AdditionText}</ins>
             </P>
             <P className='mb-0'>
               <u>{UnderLineText}</u>
             </P>
             <P className='mb-0'>
               <small>{SmallText}</small>
             </P>
             <P className='mb-0'>
               <strong>{StrongText}</strong>
             </P>
             <P className='mb-0'>
               <em>{ItalicText}</em>
             </P>
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default InlineText;
