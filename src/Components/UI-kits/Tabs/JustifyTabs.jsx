import React, { useState } from 'react';
import { Card, CardBody, CardHeader, Col, Nav, NavItem, NavLink } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Href, JustifyTabsHeader, JustifyTabsTitle } from '../../../Constant';
import { P } from '../../../AbstractElements';
import { justifyTabsData } from '../../../Data/UiKitsData/TabsData';
import JustifyTabsContent from './JustifyTabsContent';

const JustifyTabs = () => {
   const [isActive, setIsActive] = useState(2);
   const activeHandle = (value) => {
     setIsActive(value);
   };
   return (
     <Col xxl={6}>
       <Card>
         <CommonHeaderWithPara heading={JustifyTabsTitle} subTitle={<>Use the <code>{".nav-link"}</code> with <code>{".active"}</code> class and set content using flex property.</>} />
         <CardBody>
           <CardHeader className='d-flex justify-content-between align-items-center flex-wrap gap-2 pb-2 p-0'>
             <P>
               <em className='txt-danger'>{JustifyTabsHeader}</em>
             </P>
             <Nav className='nav-warning' pills>
               {justifyTabsData.map((data) => (
                 <NavItem key={data.id}>
                   <NavLink href={Href} className={`${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)}>{data.title}</NavLink>
                 </NavItem>
               ))}
             </Nav>
           </CardHeader>
           <CardBody className='px-0 pb-0'>
             <JustifyTabsContent isActive={isActive} />
           </CardBody>
         </CardBody>
       </Card>
     </Col>
   );
}
export default JustifyTabs;
