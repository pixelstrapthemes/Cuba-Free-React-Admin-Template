import React, { useState } from 'react';
import MaterialStyleTabContent from './MaterialStyleTabContent';
import { Card, CardBody, Col, Nav, NavItem, NavLink } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Href, MaterialStyleTabsTitle, User } from '../../../Constant';
import { materialStyleTabData } from '../../../Data/UiKitsData/TabsData';

const MaterialStyleTab = () => {
  const [isActive, setIsActive] = useState(2);
  const activeHandle = (value) => {
    setIsActive(value);
  };
  return (
    <Col xxl={6}>
      <Card>
        <CommonHeaderWithPara heading={MaterialStyleTabsTitle} subTitle={<>Use the <code>{".nav-link"}</code> with <code>{".active"}</code> class through access new tabs. And icons of design for attractive webpage.</>} />
        <CardBody>
          <Nav className='border-tab border-0 mb-0 nav-danger' tabs>
            <NavItem>
              <NavLink className={`nav-border pt-0 txt-danger nav-danger ${isActive === 1 && 'active'}`} onClick={() => activeHandle(1)} href={Href}>
                <i className='icofont icofont-man-in-glasses'></i>
                {User}
              </NavLink>
            </NavItem>
            {materialStyleTabData.map((data) => (
              <NavItem key={data.id}>
                <NavLink className={`nav-border txt-danger nav-danger ${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)} href={Href}>
                  <i className={`icofont icofont-${data.icon}`}></i>
                  {data.title}
                </NavLink>
              </NavItem>
            ))}
          </Nav>
          <MaterialStyleTabContent isActive={isActive} />
        </CardBody>
      </Card>
    </Col>
  );
};
export default MaterialStyleTab;
