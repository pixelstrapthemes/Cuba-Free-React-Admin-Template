import React, { Fragment } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { BootstrapTabsTitle, Tabs } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import SimpleTabs from './SimpleTabs';
import IconsWithTabs from './IconsWithTabs';
import VerticalTabs from './VerticalTabs';
import PillsTab from './PillsTab';
import JustifyTabs from './JustifyTabs';
import MaterialLeftTabs from './MaterialLeftTabs';
import MaterialStyleTab from './MaterialStyleTab';
import BorderTabs from './BorderTabs';

const TabsContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={BootstrapTabsTitle} parent={Tabs} title={BootstrapTabsTitle} />
        <Container  fluid>
            <Row>
              <SimpleTabs />
              <IconsWithTabs />
              <VerticalTabs />
              <PillsTab />
              <JustifyTabs />
              <MaterialLeftTabs />
              <MaterialStyleTab />
              <BorderTabs />
            </Row>
          </Container>
     </Fragment>
   );
}
export default TabsContainer;
