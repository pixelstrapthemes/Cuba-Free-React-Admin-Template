import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { DisplayBodyHeader, DisplayHeadingEndText, DisplayHeadingText, DisplayHeadingText1} from '../../../Constant';
import { displayHeadingData } from '../../../Data/UiKitsData/TypographyData';
import { H1 } from '../../../AbstractElements';

const DisplayHeading = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={DisplayHeadingText} subTitle={<>{DisplayHeadingText1} <mark>{DisplayHeadingText}</mark>
            {DisplayHeadingEndText}</>} />
         <CardBody className='d-flex flex-column gap-2'>
           <H1 className='display-1'>{DisplayBodyHeader}</H1>
           {displayHeadingData.map((item) => (
             <H1 key={item.id} className={item.displayClass}>
               {item.title}
             </H1>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default DisplayHeading;
