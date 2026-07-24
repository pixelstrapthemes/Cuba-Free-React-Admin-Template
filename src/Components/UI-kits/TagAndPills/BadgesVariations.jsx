import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { BadgesVariationsTitle, Primary } from '../../../Constant';
import { Badges } from '../../../AbstractElements';
import { variationsData } from '../../../Data/UiKitsData/TagAndPillsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const BadgesVariations = () => {
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={BadgesVariationsTitle} subTitle={<>Use the <code>{".badge"}</code> utility class to make more badges.</>} />
         <CardBody>
           <div className='badge-spacing'>
             <Badges color='primary'>{Primary}</Badges>
             {variationsData.map((data)=>(
             <Badges key={data.id} color={data.badgeClass} className={`${data.textClass?data.textClass:'' } ${data.tagClass?data.tagClass:''}`}>
               {data.text}
             </Badges>
             ))}
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BadgesVariations;
