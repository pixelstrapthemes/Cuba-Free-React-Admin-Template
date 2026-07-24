import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { H6, Image } from '../../../AbstractElements';
import { Buy, Href, Premium, ProAccount, PurchaseNow } from '../../../Constant';
import { Link } from 'react-router-dom';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const ProAccountCard = () => {
  return (
    <Col xxl={3} md={6} className='box-col-6 col-ed-none wow zoomIn'>
      <Card className='purchase-card'>
        <Image className='img-fluid' src={dynamicImage(`dashboard/purchase.png`)} alt='purchase' />
        <CardBody className='pt-3'>
          <H6 className='mb-3'>
            {Buy} <a href={Href}>{ProAccount}</a> {Premium}
          </H6>
          <Link className='purchase-btn btn btn-primary btn-hover-effect f-w-500' to='https://1.envato.market/3GVzd' target='_blank'>
            {PurchaseNow}
          </Link>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProAccountCard;
