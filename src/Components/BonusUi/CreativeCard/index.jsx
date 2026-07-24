import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { BonusUi, CreativeCardTitle } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import BorderLeft from './BorderLeft';
import BorderRight from './BorderRight';
import BorderTop from './BorderTop';
import BorderBottom from './BorderBottom';
import BorderPrimaryState from './BorderPrimaryState';
import BorderWarningState from './BorderWarningState';
import BorderSecondaryState from './BorderSecondaryState';
import AbsoluteCard1 from './AbsoluteCard1';
import AbsoluteCard2 from './AbsoluteCard2';

const CreativeCardContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={CreativeCardTitle} parent={BonusUi} title={CreativeCardTitle} />
       <Container fluid>
            <Row>
             <BorderLeft />
             <BorderRight />
             <BorderTop />
             <BorderBottom />
             <BorderPrimaryState />
             <BorderWarningState />
             <BorderSecondaryState />
             <AbsoluteCard1 />
             <AbsoluteCard2 />
            </Row>
          </Container>
     </Fragment>
   );
}
export default CreativeCardContainer;
