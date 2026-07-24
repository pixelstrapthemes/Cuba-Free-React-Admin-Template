import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import { LargeBarsTitle } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { basicBarData } from '../../../Data/UiKitsData/ProgressData';
import { ProgressBar } from '../../../AbstractElements';

const LargeBars = () => {
   return (
      <Col xl={6}>
      <Card className='height-equal'>
      <CommonHeaderWithPara heading={LargeBarsTitle} subTitle={<>Use <code>{".lg-progress-bar"}</code> class to change progress size to large.</>} />
      <CardBody className='progress-showcase'>
        <Row>
          <Col>
            {basicBarData.map((data)=>(
              <ProgressBar key={data.id} className='lg-progress-bar' color={data.color} value={data.value}>{data.text}</ProgressBar>
            ))}
          </Col>
        </Row>
      </CardBody>
    </Card>
      </Col>
     
   );
}
export default LargeBars;
