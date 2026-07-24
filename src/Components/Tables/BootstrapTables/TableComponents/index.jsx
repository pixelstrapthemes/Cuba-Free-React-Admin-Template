import { Fragment } from "react";
import { BootstrapTablesTitle, TableComponentTitle } from "../../../../Constant";
import { Breadcrumbs } from "../../../../AbstractElements";
import { Container, Row } from "reactstrap";
import AllTableComponents from "./AllTableComponents";

export default function TableComponentContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={TableComponentTitle} parent={BootstrapTablesTitle} title={TableComponentTitle} />
      <Container fluid>
            <Row>
              <AllTableComponents/>
            </Row>
          </Container>
    </Fragment>
  )
}
