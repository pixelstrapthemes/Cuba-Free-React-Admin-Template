import React, { useState } from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import { OpenFirstModal, ToggleBetweenModals } from '../../../../Constant';
import { Btn } from '../../../../AbstractElements';
import ToggleModal2 from './ToggleModal2';
import ToggleModal1 from './ToggleModal1';
import CommonModal from '../Common/CommonModal';

const ToggleBetweenModal = () => {
  const [state, setState] = useState({ modal1: false, modal2: false, });
  const toggle = (key) => { setState((prevState) => ({ ...prevState, [key]: !prevState[key], })); };
  const toggleModal1 = () => toggle('modal1');
  const toggleModal2 = () => toggle('modal2');
  return (
    <Col xl={4}>  
      <Card>
        <CommonHeaderWithPara heading={ToggleBetweenModals} subTitle={<>Toggle between multiple modals with some clever placement of the <code>{"data-bs-target"}</code> and <code>{"data-bs-toggle"}</code> attributes</>} />
        <CardBody>
          <Btn color='dark' onClick={toggleModal1}>{OpenFirstModal}</Btn>
          <CommonModal isOpen={state.modal1} toggler={toggleModal1} center={true}>
            <ToggleModal1 toggleModal1={toggleModal1} toggleModal2={toggleModal2}/>
          </CommonModal>
          <CommonModal isOpen={state.modal2} toggler={toggleModal2} center={true}>
            <ToggleModal2 toggleModal2={toggleModal2}/>
          </CommonModal>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ToggleBetweenModal;
