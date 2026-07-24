import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import { IconsTitle } from '../../../Constant';
import CommonHeader from '../../../CommonComponent/CommonHeader';

const CommonFontAwesome = ({ title, iconType, parentCallback }) => {
  const getIconTag = (tag) => {
    parentCallback(tag);
  };
  return (
    <Col sm={12}>
      <Card>
        <CommonHeader smallHeadClass='m-b-0' smallHeading={`${title} ${IconsTitle} `} />
        <CardBody>
          <Row className='icon-lists'>
            {iconType.map((icon, i) => (
              <Col sm={6} md={4} xl={3} key={i} onClick={() => getIconTag(icon)}>
                <i className={`fa fa-${icon}`}></i> {'fa fa-'}
                {icon}
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default CommonFontAwesome;
