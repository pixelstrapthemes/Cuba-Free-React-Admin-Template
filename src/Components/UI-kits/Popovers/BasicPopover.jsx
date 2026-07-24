import React, { useState } from 'react';
import { Card, CardBody, Col, Popover, PopoverBody, PopoverHeader } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { BasicPopoverBody, BasicPopoverTitle, HurryUp } from '../../../Constant';
import CommonPopover from './CommonPopover';
import { basicPopoverData } from '../../../Data/UiKitsData/PopoverData';
import { Btn } from '../../../AbstractElements';

const BasicPopover = () => {
  const [popover, setPopover] = useState(false);
  const toggle = () => setPopover(!popover);
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara heading={BasicPopoverTitle} subTitle={<>Use the <code>{"data-bs-toggle='popover'"}</code> through popover above buttons.</>} />
        <CardBody className='common-flex popover-wrapper'>
          <Btn color='primary' className='example-popover mb-0 me-0' id='popover1' onClick={toggle}>
            {HurryUp}
          </Btn>
          <Popover isOpen={popover} target='popover1' placement='left'>
            <PopoverHeader>{BasicPopoverTitle}</PopoverHeader>
            <PopoverBody>{BasicPopoverBody}</PopoverBody>
          </Popover>
          {basicPopoverData.map((data) => (
            <CommonPopover key={data.id} btnTitle={data.buttonText} popoverHead={data.title} popoverBody={data.paragraph} btnColor={data.buttonColor} id={data.id} placement={data.placement} trigger={data.trigger} />
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};
export default BasicPopover;
