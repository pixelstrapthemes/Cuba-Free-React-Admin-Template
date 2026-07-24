import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { BasicModalTitle } from '../../../../Constant';
import SimpleButton from './SimpleButton';
import ScrollingContent from './ScrollingContent';
import TooltipPopoverModal from './TooltipPopoverModal';
import CubaModal from './CubaModal';

const BasicModal = () => {
  return (
    <Col lg={6}>
      <Card>
        <CommonHeaderWithPara heading={BasicModalTitle} subTitle={<>Different types of basic modals using like <code>{"simple/scrolling/tooltips/grid/varying modal."}</code></>} />
        <CardBody className='badge-spacing'>
          <SimpleButton />
          <ScrollingContent />
          <TooltipPopoverModal />
          <CubaModal />
        </CardBody>
      </Card>
    </Col>
  );
};
export default BasicModal;
