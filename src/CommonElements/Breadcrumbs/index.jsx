import React from 'react';
import { FiHome } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { BreadcrumbItem, Breadcrumb, Col, Row, Container } from 'reactstrap';
import { H4 } from '../../AbstractElements';

const Breadcrumbs = (props) => {
  const { parent = '', title = '', pageTitle = '' } = props;
  return (
    <Container fluid>
    <div className='page-title'>
      <Row>
        <Col xs={6}>
          <H4>{pageTitle}</H4>
        </Col>
        <Col xs={6}>
          <Breadcrumb>
            <BreadcrumbItem>
              <Link to={`${process.env.PUBLIC_URL}/dashboard/default`}>
                <FiHome />
              </Link>
            </BreadcrumbItem>
            {parent !== '' && <BreadcrumbItem>{parent}</BreadcrumbItem>}
            <BreadcrumbItem active>{title}</BreadcrumbItem>
          </Breadcrumb>
        </Col>
      </Row>
    </div>
    </Container>
  );
};
export default Breadcrumbs;
