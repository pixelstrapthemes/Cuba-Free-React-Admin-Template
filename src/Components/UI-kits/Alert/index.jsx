import React, { Fragment } from 'react';
import { AlertTitle, UiKits } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import LinkDarkTheme from './LinkDarkTheme';
import LinkLightTheme from './LinkLightTheme';
import OutlineAlerts from './OutlineAlerts';
import AlertsWithIcon from './AlertsWithIcon';
import DismissingDarkAlert from './DismissingDarkAlert';
import DismissingLightAlert from './DismissingLightAlert';
import LiveAlert from './LiveAlert';
import LeftBorderAlert from './LeftBorderAlert';
import AdditionalContent from './AdditionalContent';

const AlertContainer = () => {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={AlertTitle} parent={UiKits} title={AlertTitle} />
      <Container fluid>
        <Row>
          <LinkDarkTheme />
          <LinkLightTheme />
          <OutlineAlerts />
          <AlertsWithIcon />
          <DismissingDarkAlert />
          <DismissingLightAlert />
          <LiveAlert />
          <LeftBorderAlert />
          <AdditionalContent />
        </Row>
      </Container>
    </Fragment>
  );
};

export default AlertContainer;
