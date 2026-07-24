import React, { useState } from 'react';
import { Card, CardBody, Col, Nav, NavItem, NavLink } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Home, Href, SimpleTabsTitle } from '../../../Constant';
import { simpleAndIconTabsData} from '../../../Data/UiKitsData/TabsData';
import SimpleTabsContent from './SimpleTabsContent';

const SimpleTabs = () => {
  const [isActive, setIsActive] = useState(2);
  const activeHandle = (value) => {
    setIsActive(value);
  };
   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={SimpleTabsTitle} subTitle={<>Use the <code>{".nav-link"}</code> with <code>{".show"}</code> class to jump particular tabs.</>} />
         <CardBody>
           <Nav tabs>
             <NavItem>
               <NavLink href={Href} className={`txt-primary ${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)}>
                 {Home}
               </NavLink>
             </NavItem>
             {simpleAndIconTabsData.map((data) => (
               <NavItem key={data.id}>
                 <NavLink href={Href} className={`txt-primary ${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)}>
                   {data.title}
                 </NavLink>
               </NavItem>
             ))}
           </Nav>
           <SimpleTabsContent isActive={isActive} />
         </CardBody>
       </Card>
     </Col>
   );
}

export default SimpleTabs;
