import { Fragment } from "react";
import { ButtonGroupTitle, ButtonsTitle } from "../../../Constant";
import { Breadcrumbs } from "../../../AbstractElements";
import { Container, Row } from "reactstrap";
import ButtonGroupLists from "./ButtonGroupLists";
import RadioButtonGroup from "./RadioButtonGroup";
import CheckBoxButtonGroup from "./CheckBoxButtonGroup";
import NestingButtons from "./NestingButtons";
import VerticalButtons from "./VerticalButtons";

export default function GroupButtonsContainer() {
  return (
    <Fragment>
        <Breadcrumbs pageTitle={ButtonGroupTitle} parent={ButtonsTitle} title={ButtonGroupTitle} />
        <Container fluid>
            <Row>
                <ButtonGroupLists/>
                <RadioButtonGroup/>
                <CheckBoxButtonGroup/>
                <NestingButtons/>
                <VerticalButtons/>
            </Row>
        </Container>
    </Fragment>
  )
}
