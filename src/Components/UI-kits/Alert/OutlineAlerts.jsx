import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { OutlineAlertsTitle } from '../../../Constant';
import { Alerts, Btn, P } from '../../../AbstractElements';
import { outlineAlertsData } from '../../../Data/UiKitsData/AlertData';

const OutlineAlerts = () => {
  const [open, setOpen] = useState([{ id: 'Alert1', open: true },{ id: 'Alert2', open: true }]);
  const toggleAlert = (alertId) => { setOpen(prevOpen => prevOpen.map(alert => alert.id === alertId ? { ...alert, open: !alert.open } : alert))};

   return (
     <Col xl={6} sm={12}>
       <Card>
         <CommonHeaderWithPara heading={OutlineAlertsTitle} subTitle={<>Use the <code>{".border-*"}</code> utility class to quickly provide matching border and border-width within any alert.</>} />
         <CardBody>
          {outlineAlertsData.map(alert => (
            <Alerts key={alert.id} color="transparent" outline="true" className={`txt-${alert.color} border-${alert.color} alert-dismissible fade show ${alert.class?alert.class:''}`} target={alert.id} isOpen={open.find((item) => item.id === alert.id)?.open}>
              {alert.icon}
              <P>
                {alert.text1 && alert.text1}
                {alert.id === 'Alert1' ? (
                  <strong> {alert.specialText} </strong>
                ) : (
                  <b> {alert.specialText} </b>
                )}
                {alert.text2}
              </P>
              <Btn color="transparent" className="btn-close" id={alert.id} onClick={() => toggleAlert(alert.id)}/>
            </Alerts>
          ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default OutlineAlerts;
