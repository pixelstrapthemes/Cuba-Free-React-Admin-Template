import React, { Fragment } from 'react';
import { Col } from 'reactstrap';
import { Alerts, P } from '../../../../AbstractElements';
import { AlertParaEnd, AlertParaStart, Href, PrimaryAlertLink, PrimaryLightAlert } from '../../../../Constant';
import { leftLinkThemeData } from '../../../../Data/UiKitsData/AlertData';

const LeftLinkLightTheme = () => {
   return (
     <Col xl={6}>
       <P className='mb-0'>{PrimaryLightAlert}</P>
       <Alerts color='light-primary'>
         <P className='txt-primary'>
           {AlertParaStart}
           <a className='alert-link txt-primary' href={Href}>{PrimaryAlertLink}</a>
           {AlertParaEnd}
         </P>
       </Alerts>
       {leftLinkThemeData.map((data) => (
         <Fragment key={data.id}>
           <P className='mb-0'>{data.header2}</P>
           <Alerts color={`light-${data.alertColor}`}>
             <P className={`txt-${data.alertColor}`}>
               {AlertParaStart}
               <a className={`alert-link txt-${data.alertColor}`} href={Href}>
                 {data.linkText}
               </a>
               {AlertParaEnd}
             </P>
           </Alerts>
         </Fragment>
       ))}
     </Col>
   );
}
export default LeftLinkLightTheme;
