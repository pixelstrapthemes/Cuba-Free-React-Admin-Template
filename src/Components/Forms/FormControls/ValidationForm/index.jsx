import { Fragment } from "react";
import { Breadcrumbs } from "../../../../AbstractElements";
import { FormControlsTitle, ValidationFormTitle } from "../../../../Constant";
import { Container, Row } from "reactstrap";
import TooltipFormValidation from "./TooltipFormValidation";
import BrowserDefaults from "./BrowserDefaults";
import ValidationForm from "./ValidationForm";

export default function ValidationFormContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={ValidationFormTitle} parent={FormControlsTitle} title={ValidationFormTitle} />
      <Container fluid>
            <Row>
              <TooltipFormValidation/>
              <BrowserDefaults/>
              <ValidationForm/>
            </Row>
          </Container>
    </Fragment>
  );
}
