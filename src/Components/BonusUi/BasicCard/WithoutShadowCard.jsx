import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { ClassShadowRemove, UseTheText, WithoutShadowCardTitle} from '../../../Constant';
import { Image, P } from '../../../AbstractElements';
import { dynamicImage } from '../../../CommonComponent/CommonImage';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const WithoutShadowCard = () => {
  return (
    <Col sm={12} xl={6}>
      <Card className='shadow-none border'>
        <CommonHeaderWithPara heading={WithoutShadowCardTitle} subTitle={<>{UseTheText} <code>{'.shadow-none'}</code> {'&'} <code>{'.border'}</code>
              {ClassShadowRemove}</>} />
        <CardBody>
          <div className='flex-space flex-wrap align-items-center'>
            <Image className='tab-img' src={dynamicImage(`avtar/3.jpg`)} alt='profile' />
            <P>
              <strong>{'Visit Us:'} </strong> {'2600 Hollywood Blvd,Florida, United States- 33020'}
              <br />
              <strong>{'Mail Us:'}</strong>{'contact@us@gmail.com'}
              <br />
              <strong>{'Contact Number:'} </strong>{'(954) 357-7760'}
            </P>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default WithoutShadowCard;
