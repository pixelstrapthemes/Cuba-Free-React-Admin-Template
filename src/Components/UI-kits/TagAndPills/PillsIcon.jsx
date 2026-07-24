import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { Href, PillsIcons } from '../../../Constant';
import { Badges } from '../../../AbstractElements';
import { DollarSignIcon } from '../../../CommonComponent/SvgIcons';
import { variationsData } from '../../../Data/UiKitsData/TagAndPillsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const PillsIcon = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={PillsIcons} subTitle={<>Use the <code>{".rounded-pill"}</code> utility class to make icons badges more rounded with a larger <code>{"border-radius."}</code>.</>} />
         <CardBody>
           <div className='badge-spacing'>
             <Badges color='primary' className='rounded-circle p-2' href={Href}>
               <DollarSignIcon />
             </Badges>
             {variationsData.map((data) => (
               <Badges key={data.id} color={data.badgeClass} className={`rounded-circle p-2 ${data.textClass ? data.textClass : ''}`} href={Href}>
                 {data.icon && data.icon}
               </Badges>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default PillsIcon;
