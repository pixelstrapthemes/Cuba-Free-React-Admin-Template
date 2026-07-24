import React, { Fragment } from 'react';
import { Col } from 'reactstrap';
import { Alerts, P } from '../../../../AbstractElements';
import { AlertParaEnd, AlertParaStart, Href } from '../../../../Constant';
import { rightLinkThemeData } from '../../../../Data/UiKitsData/AlertData';

const RightLinkDarkTheme = () => {
   return (
     <Col xl={6}>
       {rightLinkThemeData.map((data) => (
         <Fragment key={data.id}>
           <P className='mb-0'>{data.header}</P>
           <Alerts color={data.alertColor} className='dark'>
             <P>
               {AlertParaStart}
               <a className={`alert-link ${data.textColor ? data.textColor : ''}`} href={Href}>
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
export default RightLinkDarkTheme;
