import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import WelcomeCard from './WelcomeCard';
import WidgetsWrapper from './WidgetsWrapper';
import OverAllBalance from './OverAllBalance';
import RecentOrders from './RecentOrders';
import ActivityCard from './ActivityCard';
import RecentSalesCard from './RecentSalesCard';
import TimelineCard from './TimelineCard';
import ProAccountCard from './ProAccountCard';
import UsersAndFollowers from './UsersAndFollowers';
import PaperNoteCard from './PaperNoteCard';
import { Dashboard, Default } from '../../../Constant';

const DefaultContainer = () => {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={Default} parent={Dashboard} title={Default} />
      <Container fluid>
        <Row className='widget-grid'>
          <WelcomeCard />
          <WidgetsWrapper />
          <OverAllBalance />
          <RecentOrders />
          <ActivityCard />
          <RecentSalesCard />
          <TimelineCard />
          <ProAccountCard />
          <UsersAndFollowers />
          <PaperNoteCard />
        </Row>
      </Container>
    </Fragment>
  );
};

export default DefaultContainer;
