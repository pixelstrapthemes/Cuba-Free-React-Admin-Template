import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { LiveAlertBodyPara, LiveAlertPara, LiveAlertTitle, ShowLiveAlert } from '../../../Constant';
import { Alerts, Btn, P } from '../../../AbstractElements';

const LiveAlert = () => {
  const [data, setData] = useState([])
  const removeValue = (item) => {
      setData(data.filter((value, index) => {
          return value !== item;
      }));
  }
   return (
     <Col xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={LiveAlertTitle} subTitle={LiveAlertPara} />
         <CardBody className='live-dark'>
          {data.map((item, index) => (
            <Alerts color='light' className='alert-dismissible' key={index}>
                <P>{LiveAlertBodyPara}</P>
                <Btn color='transperant' className='btn-close' onClick={() => { removeValue(item) }} />
            </Alerts>
          ))}
          <Btn color='dark' onClick={() => { setData((prev) => [...prev, prev.length + 1]) }}>{ShowLiveAlert}</Btn>
         </CardBody>
       </Card>
     </Col>
   );
}
export default LiveAlert;
