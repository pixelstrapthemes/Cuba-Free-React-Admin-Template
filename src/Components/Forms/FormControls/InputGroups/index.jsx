import { Fragment } from "react";
import { Container, Row } from "reactstrap";
import { Breadcrumbs } from "../../../../AbstractElements";
import { FormControlsTitle, InputGroupsTitle } from "../../../../Constant";
import ButtonAddons from "./ButtonAddons";
import CustomForms from "./CustomForms";
import CustomFileInput from "./CustomFileInput";
import ButtonsWithDropdowns from "./ButtonsWithDropdowns";
import SegmentedButtons from "./SegmentedButtons";
import CheckboxesAndRadios from "./CheckboxesAndRadios";
import Sizing from "./Sizing";
import MultipleInputs from "./MultipleInputs";
import BasicInputGroups from "./BasicInputGroups";
import VariationAddons from "./VariationAddons";

function InputGroupsContainer() {
  return (
    <Fragment>
      <Breadcrumbs pageTitle={InputGroupsTitle} parent={FormControlsTitle} title={InputGroupsTitle}/>
      <Container fluid>
        <Row>
          <ButtonAddons/>
          <CustomForms/>
          <CustomFileInput/>
          <ButtonsWithDropdowns/>
          <SegmentedButtons/>
          <CheckboxesAndRadios/>
          <Sizing/>
          <MultipleInputs/>
          <BasicInputGroups/>
          <VariationAddons/> 
        </Row>
      </Container>
    </Fragment>
  )
}
export default InputGroupsContainer;