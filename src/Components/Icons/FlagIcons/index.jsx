import { Fragment, useState } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { FlagIconsTitle, IconsTitle } from '../../../Constant';
import { Card, CardBody, Col, Container, Row } from 'reactstrap';
import FlagIconBody from './FlagIconBody';
import CommonHeader from '../../../CommonComponent/CommonHeader';
import IconMarkUp from '../Common/IconMarkUp';

const FlagIconsContainer = () => {
  const [iconTag, setIconTag] = useState('');
  const [icon, setIcon] = useState ('');
  const [iconFClass, setIconFClass] = useState('');

   return (
     <Fragment>
       <Breadcrumbs pageTitle={FlagIconsTitle} parent={IconsTitle} title={FlagIconsTitle} />
       <Container fluid>
         <Row>
           <Col sm={12}>
             <Card>
               <CommonHeader smallHeadClass='m-b-0' smallHeading={FlagIconsTitle} />
               <CardBody>
                 <FlagIconBody setIcon={setIcon} setIconTag={setIconTag} setIconFClass={setIconFClass} />
               </CardBody>
             </Card>
           </Col>
         </Row>
       </Container>
       <IconMarkUp iconTag={iconTag} icon={icon} iconFClass={iconFClass} />
     </Fragment>
   );
}
export default FlagIconsContainer;
