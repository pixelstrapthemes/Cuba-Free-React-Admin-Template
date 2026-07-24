import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { SmallBarsTitle } from '../../../Constant';
import { smallBarsData } from '../../../Data/UiKitsData/ProgressData';

const SmallBars = () => {
  return (
    <Col xl={6}>
      <Card className='height-equal' style={{ minHeight: '338.609px' }}>
        <CommonHeaderWithPara heading={SmallBarsTitle} subTitle={<>Use <code>{".sm-progress-bar"}</code> class to change progress size to small.</>} />
        <CardBody className='progress-showcase progress-b-space'>
          <Row>
            <Col>
              {smallBarsData.map((data) => (
                <div key={data.id} className={`progress sm-progress-bar overflow-visible ${data.class ? data.class : ''}`}>
                  <div className='progress-bar-animated small-progressbar bg-primary rounded-pill progress-bar-striped' style={{width: data.value}}>
                    <span className='txt-primary progress-label'>{data.text}</span>
                    <span className='animate-circle'></span>
                  </div>
                </div>
              ))}
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default SmallBars;
