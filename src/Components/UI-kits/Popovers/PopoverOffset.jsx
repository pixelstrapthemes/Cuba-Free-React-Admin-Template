import React, { useState } from 'react';
import { Card, CardBody, Col, Popover, PopoverBody, PopoverHeader } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { Btn } from '../../../AbstractElements';
import CommonPopover from './CommonPopover';
import { PopoverOffset50Title, PopoverOffsetBody, PopoverOffsetHead, PopoverOffsetTitle } from '../../../Constant';
import { popoverOffsetData } from '../../../Data/UiKitsData/PopoverData';

const PopoverOffset = () => {
  const [popover, setPopover] = useState(false);
  const toggle = () => setPopover(!popover);
  return (
    <Col sm={12}>
      <Card>
        <CommonHeaderWithPara heading={PopoverOffsetTitle} subTitle={<>Use the <code>{"data-bs-offset='*,*'"}</code> through popover offset above buttons.</>} />
        <CardBody className='common-flex popover-wrapper'>
          <Btn color='secondary' className='example-popover mb-0 me-0' id='offsetPopover' onClick={toggle}>
            {PopoverOffset50Title}
          </Btn>
          <Popover isOpen={popover} target='offsetPopover' offset={[50,0]}>
            <PopoverHeader>{PopoverOffsetHead}</PopoverHeader>
            <PopoverBody>{PopoverOffsetBody}</PopoverBody>
          </Popover>
          {popoverOffsetData.map((data) => (
            <CommonPopover key={data.id} btnTitle={data.buttonText} offset={[-50,0]} popoverHead={data.title} popoverBody={data.paragraph} btnColor={data.buttonColor} id={data.id} placement={data.placement} />
          ))}
        </CardBody>
      </Card>
    </Col>
  );
}
export default PopoverOffset;
