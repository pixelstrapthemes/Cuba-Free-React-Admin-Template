import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { ListingTypographyTitle } from '../../../../Constant';
import OrderList from './OrderList';
import DescriptionList from './DescriptionList';
import UnOrderList from './UnOrderList';

const ListingTypography = () => {
  return (
    <Col sm={12} className='listing'>
      <Card>
        <CommonHeaderWithPara heading={ListingTypographyTitle} subTitle={<>All typography list:- <code>&lt;{"ul"}&gt;</code>, <code>&lt;{"ol"}&gt;</code> & <code>&lt;{"dl"}&gt;</code></>} />
        <CardBody>
          <Row className='g-3'>
            <UnOrderList />
            <OrderList />
            <DescriptionList />
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ListingTypography;
