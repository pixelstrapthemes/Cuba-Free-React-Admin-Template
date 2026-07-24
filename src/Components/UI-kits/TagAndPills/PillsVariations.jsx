import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { PillsVariationsTitle, Primary } from '../../../Constant';
import { Badges } from '../../../AbstractElements';
import { variationsData } from '../../../Data/UiKitsData/TagAndPillsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const PillsVariations = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={PillsVariationsTitle} subTitle={<>Use the <code>{".rounded-pill"}</code> utility class to make badges more rounded with a larger <code>{"border-radius"}</code>.</>} />
         <CardBody>
           <div className='badge-spacing'>
             <Badges color='primary' className='rounded-pill'>{Primary}</Badges>
             {variationsData.map((data) => (
               <Badges key={data.id} color={data.badgeClass} className={`rounded-pill ${data.textClass ? data.textClass : ''} ${data.tagClass ? data.tagClass : ''}`}>
                 {data.text}
               </Badges>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default PillsVariations;
