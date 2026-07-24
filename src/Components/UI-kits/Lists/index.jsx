import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { ListTitle,   UiKits } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import DefaultList from './DefaultList';
import ActiveList from './ActiveList';
import FlushList from './FlushList';
import ContextualClasses from './ContextualClasses';
import HorizontalLists from './HorizontalLists';
import CustomContentList from './CustomContentList';
import ListWithCheckbox from './ListWithCheckbox';
import ListWithRadio from './ListWithRadio';
import ListWithNumbers from './ListWithNumbers';
import JavaScriptBehavior from './JavaScriptBehavior';
import NumberedBadgeList from './NumberedBadgeList';
import DisabledList from './DisabledList';
import ScrollableList from './ScrollableList';

const ListContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={ListTitle} parent={UiKits} title={ListTitle} />
       <Container fluid>
            <Row>
              <DefaultList />
              <ActiveList />
              <FlushList />
              <ContextualClasses />
              <HorizontalLists />
              <CustomContentList />
              <ListWithCheckbox />
              <ListWithRadio />
              <ListWithNumbers />
              <JavaScriptBehavior />
              <NumberedBadgeList />
              <DisabledList />
              <ScrollableList />
            </Row>
          </Container>
     </Fragment>
   );
}

export default ListContainer;
