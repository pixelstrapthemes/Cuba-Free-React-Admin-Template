import React, { Fragment } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import FullscreenModalButton from './FullscreenModalButton';
import { FullscreenModalTitle } from '../../../../Constant';
import FullscreenBelowSm from './FullscreenBelowSm';
import FullscreenBelowMd from './FullscreenBelowMd';
import FullscreenBelowLg from './FullscreenBelowLg';
import FullscreenBelowXl from './FullscreenBelowXl';
import FullscreenBelowXxl from './FullscreenBelowXxl';

const FullScreenModal = () => { 
   return (
      <Fragment>
          <Col xl={12}> 
                <Card> 
                <CommonHeaderWithPara heading={FullscreenModalTitle} subTitle={<>Another override is the option to pop up a modal that covers the user viewport, available via modifier classes that are placed on a <code>{".modal-dialog"}</code>.</>}/>
                  <CardBody className="badge-spacing">
                    <FullscreenModalButton />
                    <FullscreenBelowSm />
                    <FullscreenBelowMd />
                    <FullscreenBelowLg />
                    <FullscreenBelowXl />
                    <FullscreenBelowXxl />
                  </CardBody>
                </Card>
              </Col>
      </Fragment>
   );
}
export default FullScreenModal;
