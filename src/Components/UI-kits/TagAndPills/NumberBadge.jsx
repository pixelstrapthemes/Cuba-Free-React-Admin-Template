import React from 'react';
import { Href, NumberBadgeTitle } from '../../../Constant';
import { Card, CardBody, Col } from 'reactstrap';
import { Badges } from '../../../AbstractElements';
import { variationsData } from '../../../Data/UiKitsData/TagAndPillsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const NumberBadge = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={NumberBadgeTitle} subTitle={<>Use the <code>{".badge"}</code> utility class to make number of more badges.</>} />
         <CardBody>
           <div className='badge-spacing'>
             <Badges color='primary' href={Href}>{'1'}</Badges>
             {variationsData.map((data) => (
               <Badges key={data.id} color={data.badgeClass} className={data.textClass ? data.textClass : ''} href={Href}>
                 {data.id}
               </Badges>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default NumberBadge;
