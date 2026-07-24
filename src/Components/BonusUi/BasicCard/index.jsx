import React, { Fragment } from 'react';
import { BasicCardTitle, BonusUi } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import BasicCard from './BasicCard';
import FlatCard from './FlatCard';
import WithoutShadowCard from './WithoutShadowCard';
import IconInHeading from './IconInHeading';
import DarkColorCard from './DarkColorCard';
import InfoColorHeader from './InfoColorHeader';
import InfoColorBody from './InfoColorBody';
import InfoColorFooter from './InfoColorFooter';

const BasicCardContainer = () => {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={BasicCardTitle} parent={BonusUi} title={BasicCardTitle} />
      <Container fluid>
        <Row>
          <BasicCard />
          <FlatCard />
          <WithoutShadowCard />
          <IconInHeading />
          <DarkColorCard />
          <InfoColorHeader />
          <InfoColorBody />
          <InfoColorFooter />
        </Row>
      </Container>
    </Fragment>
  );
};
export default BasicCardContainer;
