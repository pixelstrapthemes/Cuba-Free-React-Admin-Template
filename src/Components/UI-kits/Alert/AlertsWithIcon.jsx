import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { AlertsWithIconTitle } from '../../../Constant';
import { Alerts, Btn, P } from '../../../AbstractElements';
import { iconAlertsData } from '../../../Data/UiKitsData/AlertData';

const AlertsWithIcon = () => {
  const [open, setOpen] = useState([{ id: 'Alert1', open: true },{ id: 'Alert2', open: true }]);
  const toggleAlert = (alertId) => { setOpen(prevOpen => prevOpen.map(alert => alert.id === alertId ? { ...alert, open: !alert.open } : alert))};

   return (
     <Col sm={12} xl={6}>
       <Card>
         <CommonHeaderWithPara heading={AlertsWithIconTitle} subTitle={<>Use the <code>{".dismiss-text"}</code> class to add dismiss text instead of icon.</>} />
         <CardBody className='dark-txt'>
            {iconAlertsData.map(alert => (
              <Alerts key={alert.id} color="transparent" className={`txt-${alert.color} border-${alert.color} alert-dismissible fade show p-0 ${alert.class?alert.class:''}`} target={alert.id} isOpen={open.find((item) => item.id === alert.id)?.open}>
                <div className={`alert-arrow bg-${alert.color}`}>
                  <i className={`icon-${alert.icon}`}></i>
                </div>
                <P>
                  {alert.text1} <strong> {alert.specialText} </strong> {alert.text2 && alert.text2}
                </P>
                <Btn color={alert.color} className="p-0 border-0 me-2 ms-auto" id={alert.id} onClick={() => toggleAlert(alert.id)}>
                  <span className={`'bg-${alert.color} px-3 py-1`}>{alert.spanText}</span>
                </Btn>
              </Alerts>
            ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default AlertsWithIcon;
