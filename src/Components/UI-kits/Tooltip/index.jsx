import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { TooltipPageTitle, UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import BasicTooltip from './BasicTooltip';
import ColoredTooltip from './ColoredTooltip';
import ToolDirection from './ToolDirection';
import HtmlHoverEffect from './HtmlHoverEffect';
import FilledTooltip from './FilledTooltip';

const TooltipContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={TooltipPageTitle} parent={UiKits} title={TooltipPageTitle} />
       <Container fluid>
         <Row>
           <BasicTooltip/>
           <ColoredTooltip />
           <ToolDirection />
           <HtmlHoverEffect />
           <FilledTooltip />
         </Row>
       </Container>
     </Fragment>
   );
}
export default TooltipContainer;
