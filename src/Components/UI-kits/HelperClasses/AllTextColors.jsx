import React, { Fragment } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AllTextColorsBodyText1, AllTextColorsBodyText2, AllTextColorsStrongText, AllTextColorsText1, SmallClass, TextColorTitle } from '../../../Constant';
import { allTextColorsData } from '../../../Data/UiKitsData/HelperClassesData';

const AllTextColors = () => {
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={TextColorTitle} subTitle={<>{AllTextColorsText1} <code>{'.font-*'}</code> {SmallClass}.</>} />
         <CardBody>
           <div className='helper-common-box'></div>
           <div className='font-primary'>
             {AllTextColorsBodyText1} <strong>{AllTextColorsStrongText} </strong> {AllTextColorsBodyText2}
           </div>
           {allTextColorsData.map((data) => (
             <Fragment key={data.id}>
               <div className='helper-common-box'></div>
               <div className={`font-${data.fontClass}`}>
                 {data.text} <strong>{data.strongText}</strong> {data.text2}
               </div>
             </Fragment>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default AllTextColors;
