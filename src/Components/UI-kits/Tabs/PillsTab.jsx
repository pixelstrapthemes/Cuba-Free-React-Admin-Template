import React, { useState } from 'react';
import PillsTabContent from './PillsTabContent';
import { Card, CardBody, Col, Nav, NavItem, NavLink } from 'reactstrap';
import { AboutUs, Href, PillsTabsTitle } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { pillsTabData } from '../../../Data/UiKitsData/TabsData';

const PillsTab = () => {
   const [isActive, setIsActive] = useState(3);
   const activeHandle = (value) => {
     setIsActive(value);
   };
   return (
     <Col sm={12} xxl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={PillsTabsTitle} subTitle={<>Use the <code>{'data-bs-toggle="pill"'}</code> to tabs pill shape. And mandatory for <code>{".active"}</code> class.</>} />
         <CardBody>
           <Nav className='nav-primary' pills>
             <NavItem>
               <NavLink href={Href} className={`${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)}>
                 {AboutUs}
               </NavLink>
             </NavItem>
             {pillsTabData.map((data) => (
               <NavItem key={data.id}>
                 <NavLink href={Href} className={`${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)}>
                   {data.title}
                 </NavLink>
               </NavItem>
             ))}
           </Nav>
           <PillsTabContent isActive={isActive} />
         </CardBody>
       </Card>
     </Col>
   );
}
export default PillsTab;
