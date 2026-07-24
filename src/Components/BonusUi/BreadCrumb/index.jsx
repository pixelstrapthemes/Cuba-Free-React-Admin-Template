import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { BonusUi, BreadcrumbTitle } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import DefaultBreadCrumb from './DefaultBreadCrumb';
import DividerBreadCrumb from './DividerBreadCrumb';
import IconsBreadCrumb from './IconsBreadCrumb';
import VariationBreadCrumb from './VariationBreadCrumb';
import ColoredBreadCrumb from './ColoredBreadCrumb/index';

const BreadCrumbContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={BreadcrumbTitle} parent={BonusUi} title={BreadcrumbTitle} />
       <Container fluid>
            <Row>
             <DefaultBreadCrumb />
              <DividerBreadCrumb />
              <IconsBreadCrumb />
              <VariationBreadCrumb />
              <ColoredBreadCrumb />
            </Row>
          </Container>
     </Fragment>
   );
}
export default BreadCrumbContainer;
