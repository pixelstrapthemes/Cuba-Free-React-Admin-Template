import React from 'react';
import { Card, CardBody, Col, Row } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import LeftLinkDarkTheme from './LeftLinkDarkTheme';
import { LinkDarkTitle } from '../../../../Constant';
import RightLinkDarkTheme from './RightLinkDarkTheme';

const LinkDarkTheme = () => {
   return (
     <Col xl={12}>
       <Card>
         <CommonHeaderWithPara heading={LinkDarkTitle} subTitle={<>Use the <code>{".alert-link"}</code> utility class to quickly provide matching colored links within any alert.</>} />
         <CardBody>
           <Row>
            <LeftLinkDarkTheme />
            <RightLinkDarkTheme />
           </Row>
         </CardBody>
       </Card>
     </Col>
   );
}
export default LinkDarkTheme;
