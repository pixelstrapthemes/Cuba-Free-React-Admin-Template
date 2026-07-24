import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { DailyDropdown } from '../../../Constant';
import { Activity } from '../../../Constant';
import ActivityCardList from './ActivityCardList';
import CommonHeaderWithDropdown from '../../../CommonComponent/CommonHeaderDropdown';

const ActivityCard = () => {
  return (
    <Col xxl={4} xl={5} md={6} sm={7} className='notification box-col-6'>
      <Card className='height-equal'>
        <CommonHeaderWithDropdown end={true} dropDownTitle='Today' headerClassName='card-no-border' heading={Activity} caret={true} dropDownList={DailyDropdown} />
        <CardBody className='pt-0'>
          <ActivityCardList />
        </CardBody>
      </Card>
    </Col>
  );
};
export default ActivityCard;
