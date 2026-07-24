import React, { useState } from 'react';
import { Card, CardBody, Col, Nav, NavItem, NavLink } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Home, Href, IconsWithTabsTitle } from '../../../Constant';
import { simpleAndIconTabsData } from '../../../Data/UiKitsData/TabsData';
import IconTabsContent from './IconTabsContent';

const IconsWithTabs = () => {
   const [isActive, setIsActive] = useState(1);
   const activeHandle = (value) => {
     setIsActive(value);
   };
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={IconsWithTabsTitle} subTitle={<>Use the <code>{".nav-link"}</code> with feather icons. And <code>{".show"}</code> class to tabs change.</>} />
         <CardBody>
           <Nav tabs>
             <NavItem>
               <NavLink href={Href}  className={`txt-secondary ${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)}>
                 <i className='icofont icofont-ui-home'></i>{Home}
               </NavLink>
             </NavItem>
             {simpleAndIconTabsData.map((data) => (
               <NavItem key={data.id}>
                 <NavLink href={Href} className={`txt-secondary ${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)}>
                   <i className={`icofont icofont-${data.icon}`}></i>
                   {data.title}
                 </NavLink>
               </NavItem>
             ))}
           </Nav>
           <IconTabsContent isActive={isActive} />
         </CardBody>
       </Card>
     </Col>
   );
}
export default IconsWithTabs;
