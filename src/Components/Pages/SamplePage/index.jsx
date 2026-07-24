import { Fragment } from "react";
import { Card, CardBody, Col, Container, Row } from "reactstrap";
import { Breadcrumbs, P } from "../../../AbstractElements";
import { PagesTitle, SampleCardText, SampleCardTitle, SamplePageTitle } from "../../../Constant";
import CommonHeader from "../../../CommonComponent/CommonHeader";

export default function SamplePageContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={SamplePageTitle} parent={PagesTitle} title={SamplePageTitle}/>
      <Container fluid>
        <Row>
          <Col sm={12}>
            <Card>
                <CommonHeader smallHeading={SampleCardTitle} span={SampleCardText} />
                <CardBody>
                    <P><strong>{'Web Design Trends: '}</strong>{" Stay up-to-date with the latest trends in web design, such as the use of animations, micro-interactions, dark mode, and unique navigation techniques.Keep your website's navigation simple and intuitive, allowing users to find what they need easily without overwhelming them with options."}</P>
                    <P><strong>{'Design Tools: '}</strong>{' Information on popular design software like Adobe Photoshop, Sketch, Figma, or Adobe XD, along with tips and tricks for efficient workflow and collaboration.Compress and optimize images to improve website loading speed and overall performance, providing a better user experience.'}</P>
                    <P><strong>{'Front-End Development: '}</strong>{' A basic understanding of HTML, CSS, and JavaScript can enhance your web design skills, enabling you to create interactive and dynamic elements.Ensure sufficient contrast between text and background colors to enhance readability and accessibility, especially for users with visual impairments.'}</P>
                </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </Fragment>
  )
}
