import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { AccordionTitle, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import SimpleAccordion from './SimpleAccordion';
import FlushAccordion from './FlushAccordion';
import MultipleCollapseAccordion from './MultipleCollapseAccordion';
import WithIconsAccordion from './WithIconsAccordion';
import OutlineAccordion from './OutlineAccordion';
import HorizontalAccordion from './HorizontalAccordion';
import CollapseAccordion from './CollapseAccordion';

const AccordionContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={AccordionTitle} parent={UiKits} title={AccordionTitle} />
       <Container fluid>
         <Row>
           <SimpleAccordion />
           <FlushAccordion />
           <MultipleCollapseAccordion />
           <WithIconsAccordion />
           <OutlineAccordion />
           <HorizontalAccordion />
           <CollapseAccordion />
         </Row>
       </Container>
     </Fragment>
   );
}
export default AccordionContainer;
