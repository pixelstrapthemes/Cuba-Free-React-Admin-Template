import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { SizesModalTitle } from '../../../../Constant';
import FullScreenModal from './FullScreenModal';
import ExtraLargeModal from './ExtraLargeModal';
import LargeModal from './LargeModal';
import SmallModal from './SmallModal';

const SizesModal = () => {
  return (
    <Col lg={6}>
      <Card>
        <CommonHeaderWithPara heading={SizesModalTitle} subTitle={<>Modals have three optional sizes, available via modifier classes to be placed on a <code>{".modal-dialog"}</code></>} />
        <CardBody className='badge-spacing'>
          <FullScreenModal />
          <ExtraLargeModal />
          <LargeModal />
          <SmallModal />
        </CardBody>
      </Card>
    </Col>
  );
};
export default SizesModal;
