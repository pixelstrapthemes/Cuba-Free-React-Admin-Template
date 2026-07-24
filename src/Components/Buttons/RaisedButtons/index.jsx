import { Fragment } from 'react';
import { Col, Container, Row } from 'reactstrap';
import { Breadcrumbs } from '../../../AbstractElements'
import { ButtonsTitle, RaisedButtonsTitle } from '../../../Constant'
import RaisedDefaultButtons from './RaisedDefaultButtons';
import RaisedLargeButtons from './RaisedLargeButtons';
import RaisedSmallButtons from './RaisedSmallButtons';
import RaisedExtraSmallButtons from './RaisedExtraSmallButtons';
import RaisedActiveButtons from './RaisedActiveButtons';
import RaisedDisabledButtons from './RaisedDisabledButtons';
import RaisedCustomStateButtons from './RaisedCustomStateButtons';
import RaisedOutlineButtons from './RaisedOutlineButtons';
import RaisedBoldOutlineButtons from './RaisedBoldOutlineButtons';
import RaisedOutlineLargeButtons from './RaisedOutlineLargeButtons';
import RaisedOutlineSmallButtons from './RaisedOutlineSmallButtons';
import RaisedOutlineExtraSmallButtons from './RaisedOutlineExtraSmallButtons';
import RaisedDisabledOutlineButtons from './RaisedDisabledOutlineButtons';
import RaisedGradienButtons from './RaisedGradienButtons';

export default function RaisedButtonsContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={RaisedButtonsTitle} parent={ButtonsTitle} title={RaisedButtonsTitle}/>
      <Container fluid>
        <Row>
          <Col sm={12}>
            <RaisedDefaultButtons/>
            <RaisedLargeButtons/>
            <RaisedSmallButtons/>
            <RaisedExtraSmallButtons/>
            <RaisedActiveButtons/>
            <RaisedDisabledButtons/>
            <RaisedCustomStateButtons/>
            <RaisedOutlineButtons/>
            <RaisedBoldOutlineButtons/>
            <RaisedOutlineLargeButtons/>
            <RaisedOutlineSmallButtons/>
            <RaisedOutlineExtraSmallButtons/>
            <RaisedDisabledOutlineButtons/>
            <RaisedGradienButtons/>
          </Col>
        </Row>
      </Container>
    </Fragment>
  )
}
