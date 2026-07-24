import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { DropdownTitle, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import BasicDropdown from './BasicDropdown';
import RoundedDropdown from './RoundedDropdown';
import SplitDropdown from './SplitDropdown';
import HeadingDropdown from './HeadingDropdown';
import InputTypeDropdown from './InputTypeDropdown';
import DarkDropdown from './DarkDropdown';
import UniqueDropdown from './UniqueDropdown';
import JustifyContentDropdown from './JustifyContentDropdown';
import AlignmentsDropdown from './AlignmentsDropdown';
import HelperCardDropdown from './HelperCardDropdown';
import DividerDropdown from './DividerDropdown';
import DropdownSizing from './DropdownSizing';

const DropdownContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={DropdownTitle} parent={UiKits} title={DropdownTitle} />
       <Container fluid>
            <Row>
              <BasicDropdown />
              <RoundedDropdown />
              <SplitDropdown />
              <HeadingDropdown />
              <InputTypeDropdown />
              <DarkDropdown />
              <UniqueDropdown />
              <JustifyContentDropdown />
              <AlignmentsDropdown />
              <HelperCardDropdown />
              <DividerDropdown />
              <DropdownSizing />
            </Row>
          </Container>
     </Fragment>
   );
}
export default DropdownContainer;
