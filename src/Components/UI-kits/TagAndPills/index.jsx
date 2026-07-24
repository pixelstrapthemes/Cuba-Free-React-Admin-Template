import React, { Fragment } from 'react';
import { TagAndPillsTitle, UiKits } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import BadgesVariations from './BadgesVariations';
import PillsVariations from './PillsVariations';
import NumberBadge from './NumberBadge';
import NumberPills from './NumberPills';
import BadgeIcons from './BadgeIcons';
import PillsIcon from './PillsIcon';
import BadgeHeadings from './BadgeHeadings';
import BadgesButtons from './BadgesButtons';

const TagAndPillsContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={TagAndPillsTitle} parent={UiKits} title={TagAndPillsTitle} />
       <Container fluid>
         <Row>
           <BadgesVariations />
           <PillsVariations />
           <NumberBadge />
           <NumberPills />
           <BadgeIcons />
           <PillsIcon />
           <BadgeHeadings />
           <BadgesButtons />
         </Row>
       </Container>
     </Fragment>
   );
}
export default TagAndPillsContainer;
