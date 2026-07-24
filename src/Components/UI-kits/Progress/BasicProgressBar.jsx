import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { BasicProgressBars } from '../../../Constant';
import { ProgressBar } from '../../../AbstractElements';
import { basicBarData } from '../../../Data/UiKitsData/ProgressData';

const BasicProgressBar = () => {
  return (
    <Card>
      <CommonHeaderWithPara heading={BasicProgressBars} subTitle={<>Progress components are built with two HTML elements, some CSS to set the width, and a few attributes. We use the <code>{".progress"}</code> as a wrapper to indicate the max value of the progress bar. The <code>{".progress-bar"}</code> requires an inline style, utility class, or custom CSS to set their width.</>} />
      <CardBody className='progress-showcase'>
        <Row>
          <Col>
            <ProgressBar />
            {basicBarData.map((data)=>(
              <ProgressBar key={data.id} color={data.color} value={data.value}>{data.text}</ProgressBar>
            ))}
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};
export default BasicProgressBar;
