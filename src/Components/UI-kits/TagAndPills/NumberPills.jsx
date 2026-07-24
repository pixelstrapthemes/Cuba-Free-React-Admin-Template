import React from 'react';
import { NumberPillsTitle } from '../../../Constant';
import { Card, CardBody, Col } from 'reactstrap';
import { Badges } from '../../../AbstractElements';
import { variationsData } from '../../../Data/UiKitsData/TagAndPillsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const NumberPills = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={NumberPillsTitle} subTitle={<>Use the <code>{".rounded-circle"}</code> utility class to make badges more rounded with a larger <code>{"border-radius"}</code>.</>} />
         <CardBody>
           <div className='badge-spacing'>
             <Badges color='primary' className='rounded-circle badge-p-space'>{'1'}</Badges>
             {variationsData.map((data) => (
               <Badges key={data.id} color={data.badgeClass} className={`rounded-circle badge-p-space ${data.textClass ? data.textClass : ''}`}>
                 {data.id}
               </Badges>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default NumberPills;
