import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { BonusUi, PaginationTitle } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import DefaultPagination from './DefaultPagination';
import PageWithActiveDisable from './PageWithActiveDisable';
import PaginationWithIcons from './PaginationWithIcons';
import RoundedPagination from './RoundedPagination';
import PaginationAlignment from './PaginationAlignment';
import PaginationSizing from './PaginationSizing';

const PaginationContainer = () => {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={PaginationTitle} parent={BonusUi} title={PaginationTitle} />
       <Container fluid>
            <Row>
              <DefaultPagination />
              <PageWithActiveDisable />
              <PaginationWithIcons />
              <RoundedPagination />
              <PaginationAlignment />
              <PaginationSizing />
            </Row>
          </Container>
    </Fragment>
  );
};
export default PaginationContainer;
