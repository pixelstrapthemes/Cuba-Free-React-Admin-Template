import React, { useState } from "react";
import { Col, Modal } from "reactstrap";
import CommonDotGroup from "./CommonDotGroup";
import CommonModalHeading from "./CommonModalHeading";
import {
  BalanceModalPara,
  BalanceModalTitle1,
  BalanceModalTitle2,
  ClickOut,
} from "../../../../Constant";
import { Btn, Image } from "../../../../AbstractElements";
import { dynamicImage } from "../../../../CommonComponent/CommonImage";
import BalanceModalCard from "./BalanceModalCard";

const BalanceModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Col xl={4} md={12} className="custom-alert text-center">
      <div className="card-wrapper border rounded-3 h-100">
        <div className="cuba-demo-img">
          <CommonDotGroup />
          <CommonModalHeading
            title1={BalanceModalTitle1}
            title2={BalanceModalTitle2}
            para={BalanceModalPara}
          />
          <div className="overflow-hidden balance-modal">
            <Image
              className="img-fluid"
              src={`${dynamicImage(`alert/balance.png`)}`}
              alt="social"
            />
            <Btn color="primary" className="mx-auto mt-3" onClick={toggle}>
              {ClickOut}
            </Btn>
          </div>
          <Modal isOpen={modal} toggle={toggle} centered>
            <BalanceModalCard />
          </Modal>
        </div>
      </div>
    </Col>
  );
};
export default BalanceModal;
