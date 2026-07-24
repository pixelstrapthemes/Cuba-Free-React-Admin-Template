import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { LinkLightTitle } from '../../../../Constant';
import LeftLinkLightTheme from './LeftLinkLightTheme';
import RightLinkLightTheme from './RightLinkLightTheme';

const LinkLightTheme = () => {
   return (
     <Col xl={12}>
       <Card>
       <CommonHeaderWithPara heading={LinkLightTitle} subTitle={<>Use the <code>{".alert-link"}</code> utility class to quickly provide matching colored links within any alert.</>} />
         <CardBody>
           <Row>
            <LeftLinkLightTheme />
            <RightLinkLightTheme />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default LinkLightTheme;
