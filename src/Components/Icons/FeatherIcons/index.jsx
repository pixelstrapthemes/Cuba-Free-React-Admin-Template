import { Fragment, useState } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { FeatherIconTitle, IconsTitle } from '../../../Constant';
import { Card, CardBody, Col, Container, Row } from 'reactstrap';
import FeatherIconsBody from './FeatherIconsBody';
import CommonHeader from '../../../CommonComponent/CommonHeader';
import IconMarkUp from '../Common/IconMarkUp';

const FeatherIconContainer = () => {
   const [iconTag, setIconTag] = useState('');
   const [feathericon, setIcon] = useState('');
   const [iconFClass, setIconFClass] = useState('');
   return (
     <Fragment>
       <Breadcrumbs pageTitle={FeatherIconTitle} parent={IconsTitle} title={FeatherIconTitle} />
       <Container fluid>
         <Row>
           <Col sm={12}>
             <Card>
               <CommonHeader smallHeadClass='m-b-0' smallHeading={FeatherIconTitle} />
               <CardBody>
                 <FeatherIconsBody setIcon={setIcon} setIconTag={setIconTag} setIconFClass={setIconFClass} />
               </CardBody>
             </Card>
           </Col>
         </Row>
       </Container>
       <IconMarkUp iconTag={iconTag} icon={feathericon} iconFClass={iconFClass} />
     </Fragment>
   );
}
export default FeatherIconContainer;
