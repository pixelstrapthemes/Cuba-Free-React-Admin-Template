import React, { useState } from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import { Home, JavaScriptBehaviorTitle } from '../../../Constant';
import { LI, UL } from '../../../AbstractElements';
import JavaScriptTabContent from './JavaScriptTabContent';
import { javaScriptBehaviorTabTitles } from '../../../Data/UiKitsData/ListsData';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const JavaScriptBehavior = () => {
   const [isActive, setIsActive] = useState(1);
   const activeHandle = (value) => {
     setIsActive(value);
   };
   return (
     <Col sm={12} xl={12}>
       <Card>
         <CommonHeaderWithPara heading={JavaScriptBehaviorTitle} subTitle={<>Use the tab JavaScript plugin—include it individually or through the compiled <code>{"bootstrap.js"}</code> file to extend our list group to create table panes of local content.</>} />
         <CardBody>
           <Row>
             <Col sm={4}>
               <UL>
                 <LI className={`list-group-item-action bg-primary  ${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)}>
                   {Home}
                 </LI>
                 {javaScriptBehaviorTabTitles.map((item) => (
                   <LI key={item.id} className={`list-group-item-action list-hover-primary  ${isActive === item.id && 'active'}`} onClick={() => activeHandle(item.id)}>
                     {item.title}
                   </LI>
                 ))}
               </UL>
             </Col>
             <JavaScriptTabContent isActive={isActive} />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default JavaScriptBehavior;
