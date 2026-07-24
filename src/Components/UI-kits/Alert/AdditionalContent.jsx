import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AdditionalContentTitle, AlertHeadPara1, AlertHeadPara2, AlertHeading } from '../../../Constant';
import { Alerts, H5, P } from '../../../AbstractElements';
import { additionalContentData } from '../../../Data/UiKitsData/AlertData';

const AdditionalContent = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara heading={AdditionalContentTitle} subTitle={<>Use the <code>{".alert"}</code> utility class to quickly provide additional content within any alerts.</>} />
         <CardBody className='dark-alert'>
           <Alerts color='light-primary'>
             <H5 className='alert-heading pb-2 txt-primary'>{AlertHeading}</H5>
             <P>{AlertHeadPara1}</P>
             <hr />
             <P className='mb-0'>{AlertHeadPara2}</P>
           </Alerts>
           {additionalContentData.map((data) => (
             <Alerts color={`light-${data.alertColor}`} key={data.id}>
               <H5 className={`alert-heading pb-2 txt-${data.textColor}`}>{data.heading}</H5>
               <P>{data.para1}</P>
               <hr />
               <P className='mb-0'>{data.para2}</P>
             </Alerts>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default AdditionalContent;
