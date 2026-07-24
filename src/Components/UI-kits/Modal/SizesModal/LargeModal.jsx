import React, { Fragment, useState } from "react";
import { Btn, H6, P } from "../../../../AbstractElements";
import { LargeModalBodyHead, LargeModalTitle } from "../../../../Constant";
import {
  ChevronsRightIcon,
  CornerUpRightIcon,
} from "../../../../CommonComponent/SvgIcons";
import { largeModalData } from "../../../../Data/UiKitsData/ModalData";
import CommonModal from "../Common/CommonModal";

const LargeModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Fragment>
      <Btn color="success" onClick={toggle}>
        {LargeModalTitle}
      </Btn>
      <CommonModal
        toggler={toggle}
        isOpen={modal}
        title={LargeModalTitle}
        bodyClass="dark-modal open-main-modal"
        modalClass="modal-lg"
      >
        <div className="large-modal-header">
          <ChevronsRightIcon />
          <H6>{LargeModalBodyHead}</H6>
        </div>
        {largeModalData.map((data) => (
          <Fragment key={data.id}>
            <P className="modal-padding-space mb-0">{data.para}</P>
            {data.child &&
              data.child.map((item) => (
                <div
                  className="large-modal-body d-flex large-modal-wrapper"
                  key={item.id}
                >
                  <CornerUpRightIcon />
                  <P className="ps-1">{item.para1}</P>
                </div>
              ))}
          </Fragment>
        ))}
      </CommonModal>
    </Fragment>
  );
};
export default LargeModal;
