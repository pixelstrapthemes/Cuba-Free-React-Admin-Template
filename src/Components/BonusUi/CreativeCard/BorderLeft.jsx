import React from 'react';
import { Card, CardBody, CardHeader, Col } from 'reactstrap';
import { BorderLeftCodeText,BorderLeftParagraph1, BorderLeftParagraph2, BorderLeftTitle, IconContactTabPara } from '../../../Constant';
import { H4, P } from '../../../AbstractElements';

const BorderLeft = () => {
   return (
     <Col sm={12} md={6}>
       <Card>
         <CardHeader className='border-l-primary'>
           <H4>{BorderLeftTitle}</H4>
           <P className='mt-1 f-m-light'>
             {BorderLeftParagraph1} <code>{BorderLeftCodeText}</code> {BorderLeftParagraph2}
           </P>
         </CardHeader>
         <CardBody>
           <P>
             {IconContactTabPara}
             <br />
             <strong>{'Visit Us:'} </strong> {'2600 Hollywood Blvd,Florida, United States- 33020'}
              <br />
              <strong>{'Mail Us:'}</strong>{'contact@us@gmail.com'}
              <br />
              <strong>{'Contact Number:'} </strong>{'(954) 357-7760'}
           </P>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BorderLeft;
