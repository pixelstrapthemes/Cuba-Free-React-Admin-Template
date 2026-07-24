import React from 'react';
import { Fragment } from 'react';
import { Col, Container, Row } from 'reactstrap';
import { Footer, P } from '../../AbstractElements';

const FooterLayout = () => {
  return (
    <Fragment>
      <Footer className='footer'>
        <Container fluid> 
          <Row>
            <Col md='12' className='footer-copyright text-center'>
              <P className='mb-0'>Copyright 2024 © Cuba theme by pixelstrap</P>
            </Col>
          </Row>
        </Container>
      </Footer>
    </Fragment>
  );
};
export default FooterLayout;
