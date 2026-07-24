import React from 'react'
import { Fragment } from 'react'
import { ButtonsTitle, FlatButtonsTitle } from '../../../Constant'
import { Breadcrumbs } from '../../../AbstractElements'
import { Col, Container, Row } from 'reactstrap'
import FlatDefaultButtons from './FlatDefaultButtons'
import FlatLargeButtons from './FlatLargeButtons'
import FlatSmallButtons from './FlatSmallButtons'
import FlatExtraSmallButtons from './FlatExtraSmallButtons'
import FlatActiveButtons from './FlatActiveButtons'
import FlatDisabledButtons from './FlatDisabledButtons'
import FlatCustomStateButtons from './FlatCustomStateButtons'
import FlatOutlineButtons from './FlatOutlineButtons'
import FlatBoldBorderOutlineButtons from './FlatBoldBorderOutlineButtons'
import FlatOutlineLargeButtons from './FlatOutlineLargeButtons'
import FlatOutlineSmallButtons from './FlatOutlineSmallButtons'
import FlatOutlineExtraSmallButtons from './FlatOutlineExtraSmallButtons'
import FlatDisabledOutlineButtons from './FlatDisabledOutlineButtons'
import FlatGradientButtons from './FlatGradientButtons'

export default function FlatButtonsContainer() {
  return (
    <Fragment>
        <Breadcrumbs pageTitle={FlatButtonsTitle} parent={ButtonsTitle} title={FlatButtonsTitle} />
        <Container fluid>
            <Row>
              <Col sm={12}>
               <FlatDefaultButtons/>
               <FlatLargeButtons/>
               <FlatSmallButtons/>
               <FlatExtraSmallButtons/>
               <FlatActiveButtons/>
               <FlatDisabledButtons/>
               <FlatCustomStateButtons/>
               <FlatOutlineButtons/>
               <FlatBoldBorderOutlineButtons/>
               <FlatOutlineLargeButtons/>
               <FlatOutlineSmallButtons/>
               <FlatOutlineExtraSmallButtons/>
               <FlatDisabledOutlineButtons/>
               <FlatGradientButtons/>
              </Col>
            </Row>
        </Container>
    </Fragment>
  )
}
