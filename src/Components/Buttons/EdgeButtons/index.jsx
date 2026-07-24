import { Fragment } from "react";
import { Breadcrumbs } from "../../../AbstractElements";
import { ButtonsTitle, EdgeButtonsTitle } from "../../../Constant";
import { Col, Container, Row } from "reactstrap";
import EdgeDefaultButtons from "./EdgeDefaultButtons";
import EdgeLargeButtons from "./EdgeLargeButtons";
import EdgeSmallButtons from "./EdgeSmallButtons";
import EdgeActiveButtons from "./EdgeActiveButtons";
import EdgeDisabledButtons from "./EdgeDisabledButtons";
import EdgeCustomStateButtons from "./EdgeCustomStateButtons";
import EdgeOutlineButtons from "./EdgeOutlineButtons";
import EdgeBoldBorderButtons from "./EdgeBoldBorderButtons";
import EdgeOutlineLargeButtons from "./EdgeOutlineLargeButtons";
import EdgeOutlineSmallButtons from "./EdgeOutlineSmallButtons";
import EdgeOutlineExtraSmallButtons from "./EdgeOutlineExtraSmallButtons";
import EdgeDisabledOutlineButtons from "./EdgeDisabledOutlineButtons";
import EdgeGradienButtons from "./EdgeGradienButtons";

export default function EdgeButtonsContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={EdgeButtonsTitle} parent={ButtonsTitle} title={EdgeButtonsTitle}/>
      <Container fluid>
        <Row>
          <Col sm={12}>
            <EdgeDefaultButtons />
            <EdgeLargeButtons/>
            <EdgeSmallButtons/>
            <EdgeActiveButtons/>
            <EdgeDisabledButtons/>
            <EdgeCustomStateButtons/>
            <EdgeOutlineButtons/>
            <EdgeBoldBorderButtons/>
            <EdgeOutlineLargeButtons/>
            <EdgeOutlineSmallButtons/>
            <EdgeOutlineExtraSmallButtons/>
            <EdgeDisabledOutlineButtons/>
            <EdgeGradienButtons/>
          </Col>
        </Row>
      </Container>
    </Fragment>
  );
}
