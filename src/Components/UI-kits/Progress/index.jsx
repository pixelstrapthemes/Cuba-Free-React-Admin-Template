import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { ProgressTitle, UiKits } from '../../../Constant';
import { Col, Container, Row } from 'reactstrap';
import BasicProgressBar from './BasicProgressBar';
import StrippedAnimatedBars from './StrippedAnimatedBars';
import MultipleNumberBars from './MultipleNumberBars';
import CustomProgressBar from './CustomProgressBar';
import SmallLargeBars from './SmallLargeBars';
import CustomHeightBar from './CustomHeightBar';

const ProgressContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={ProgressTitle} parent={UiKits} title={ProgressTitle} />
       <Container fluid>
         <Row>
           <Col sm={12}>
              <BasicProgressBar />
             <StrippedAnimatedBars />
             <MultipleNumberBars />
             <CustomProgressBar />
             <SmallLargeBars />
             <CustomHeightBar />
           </Col>
         </Row>
       </Container>
     </Fragment>
   );
}
export default ProgressContainer;
