import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeader from '../../../CommonComponent/CommonHeader';

const  CommonThemifyIcon = ({ title, iconType, parentCallback }) => {
  const getIconTag = (tag) => {
    parentCallback(tag);
  };
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader smallHeadClass='m-b-0' smallHeading={title} />
        <CardBody>
          <Row className='icon-lists'>
            {iconType.map((icon, i) => (
              <Col sm={6} md={6} lg={4} key={i} onClick={() => getIconTag(icon)}>
                <i className={icon}></i>
                {icon}
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default CommonThemifyIcon;
