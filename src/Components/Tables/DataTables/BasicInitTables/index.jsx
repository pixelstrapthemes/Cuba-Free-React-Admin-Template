import { Fragment } from "react";
import { Breadcrumbs } from "../../../../AbstractElements";
import { BasicDataTablesTitle, DataTablesTitle } from "../../../../Constant";
import { Container, Row } from "reactstrap";
import ZeroConfigurationTable from "./ZeroConfigurationTable";
import StateSavingTable from "./StateSavingTable";
import ScrollVerticalDynamicHeight from "./ScrollVerticalDynamicHeight";

export default function BasicInitTablesContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={BasicDataTablesTitle} parent={DataTablesTitle} title={BasicDataTablesTitle} />
        <Container fluid>
            <Row>
             <ZeroConfigurationTable/>
             <StateSavingTable/>
             <ScrollVerticalDynamicHeight/>
            </Row>
        </Container>
    </Fragment>
  )
}
