import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { HelperClasses, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import StylesBorder from './StylesBorder';
import BorderDisplay from './BorderDisplay';
import BackGroundColor from './BackGroundColors';
import AllBorderColor from './AllBorderColor';
import ImageSizes from './ImageSizes';
import FontStyle from './FontStyle';
import FontWeight from './FontWeight';
import AllTextColors from './AllTextColors';
import FontSizes from './FontSizes';

const HelperClassesContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={HelperClasses} parent={UiKits} title={HelperClasses} />
       <Container fluid>
         <Row>
              <StylesBorder/>
              <BorderDisplay />
              <BackGroundColor />
              <AllBorderColor />
              <ImageSizes />
              <FontStyle />
              <FontWeight />
              <AllTextColors />
              <FontSizes />
            </Row>
       </Container>
     </Fragment>
   );
}
export default HelperClassesContainer;
