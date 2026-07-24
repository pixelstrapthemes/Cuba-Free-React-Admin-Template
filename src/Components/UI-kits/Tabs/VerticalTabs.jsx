import React, { useState } from 'react';
import { Card, CardBody, Col, Nav, NavLink, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Components, Home, Href, Pages, Settings, VerticalTabsTitle } from '../../../Constant';
import VerticalTabsContent from './VerticalTabsContent';

const VerticalTabs = () => {
  const [isActive, setIsActive] = useState(2);
  const activeHandle = (value) => {
    setIsActive(value);
  };
   return (
     <Col sm={12} xxl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={VerticalTabsTitle} subTitle={<>Use the <code>{"#var-pills-tab"}</code> id thorough change vertical tabs.</>} />
         <CardBody>
           <Row>
             <Col md={4} xs={12}>
               <Nav className='flex-column nav-success' pills={true}  vertical>
                 <NavLink href={Href} className={`${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)}>{Home}</NavLink>
                 <NavLink href={Href} className={`${isActive === 2 && 'active'}`} onClick={() => activeHandle(2)}>{Components}</NavLink>
                 <NavLink href={Href}  className={`${isActive === 3 && 'active'}`} onClick={() => activeHandle(3)}>{Pages}</NavLink>
                 <NavLink href={Href}  className={`${isActive === 4 && 'active'}`} onClick={() => activeHandle(4)}>{Settings}</NavLink>
               </Nav>
             </Col>
             <Col md={8} xs={12}>
               <VerticalTabsContent isActive={isActive}/>
             </Col>
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default VerticalTabs;
