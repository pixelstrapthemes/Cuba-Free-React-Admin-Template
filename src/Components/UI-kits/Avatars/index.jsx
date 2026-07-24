import React, { Fragment } from 'react';
import { AvatarsTitle, UiKits } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import SizesCard from './SizesCard';
import StatusIndicatorCard from './StatusIndicatorCard';
import ShapesCard from './ShapesCard';
import RatioCard from './RatioCard';
import GroupingCard from './GroupingCard';

const AvatarsContainer = () => {
   return (
     <Fragment>
       <Breadcrumbs pageTitle={AvatarsTitle} parent={UiKits} title={AvatarsTitle} />
      <Container fluid>
            <div className="user-profile">
              <Row>
                <SizesCard />
                <StatusIndicatorCard />
                <ShapesCard />
                <RatioCard />
                <GroupingCard/>
              </Row>
            </div>
          </Container>
     </Fragment>
   );
}
export default AvatarsContainer;
