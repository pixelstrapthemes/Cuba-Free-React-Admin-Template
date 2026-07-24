import { Fragment } from 'react'
import { ButtonsTitle, DefaultStyleTitle } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Col, Container, Row } from 'reactstrap';
import DefaultButtons from './DefaultButtons';
import LargeButtons from './LargeButtons';
import SmallButtons from './SmallButtons';
import ExtraSmallButtons from './ExtraSmallButtons';
import ActiveButtons from './ActiveButtons';
import DisabledButtons from './DisabledButtons';
import CustomStateButtons from './CustomStateButtons';
import OutlineButtons from './OutlineButtons';
import BoldBorderOutlineButtons from './BoldBorderOutlineButtons.jsx';
import OutlineLargeButtons from './OutlineLargeButtons';
import OutlineSmallButtons from './OutlineSmallButtons';
import OutlineExtraSmallButtons from './OutlineExtraSmallButtons';
import DisabledOutlineButtons from './DisabledOutlineButtons';
import GradienButtons from './GradienButtons';

export default function DefaultStyleContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={DefaultStyleTitle} parent={ButtonsTitle} title={DefaultStyleTitle} />
        <Container fluid>
            <Row>
              <Col sm={12}>
                <DefaultButtons/>
                <LargeButtons/>
                <SmallButtons/>
                <ExtraSmallButtons/>
                <ActiveButtons/>
                <DisabledButtons/>
                <CustomStateButtons/>
                <OutlineButtons/>
                <BoldBorderOutlineButtons/>
                <OutlineLargeButtons/>
                <OutlineSmallButtons/>
                <OutlineExtraSmallButtons/>                
                <DisabledOutlineButtons/>
                <GradienButtons/>
              </Col>
            </Row>
          </Container>
    </Fragment>
  )
}
