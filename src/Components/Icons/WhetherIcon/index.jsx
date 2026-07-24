import React from 'react'
import { Fragment } from 'react'
import { Breadcrumbs } from '../../../AbstractElements'
import { IconsTitle, WhetherIconTitle, WhetherIconsWithAnimations } from '../../../Constant'
import { Card, CardBody, Col, Container, Row } from 'reactstrap'
import WhetherIconBody from './WhetherIconBody'
import CommonHeader from '../../../CommonComponent/CommonHeader'

export default function WhetherIconContainer() {
  return (
    <Fragment>
       <Breadcrumbs pageTitle={WhetherIconTitle} parent={IconsTitle} title={WhetherIconTitle} />
        <Container fluid={true}>
            <Row>
                <Col sm={12}>
                    <Card>
                        <CommonHeader headerClassName='m-b-0' smallHeading={WhetherIconsWithAnimations}/>
                        <CardBody>
                           <WhetherIconBody />
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    </Fragment>
  )
}