import React, { Fragment, useState } from "react";
import { Btn, H6, P } from "../../../../AbstractElements";
import {
  ExtraLargeModalTitle,
  FullScreenModalTitle,
} from "../../../../Constant";
import { ChevronsRightIcon } from "../../../../CommonComponent/SvgIcons";
import { fullScreenModalData } from "../../../../Data/UiKitsData/ModalData";
import CommonModal from "../Common/CommonModal";

const FullScreenModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Fragment>
      <Btn color="secondary" onClick={toggle}>
        {FullScreenModalTitle}
      </Btn>
      <CommonModal
        toggler={toggle}
        isOpen={modal}
        title={ExtraLargeModalTitle}
        bodyClass="dark-modal open-main-modal"
        modalClass="modal-fullscreen"
      >
        {fullScreenModalData.map((data) => (
          <Fragment key={data.id}>
            <div className="large-modal-header">
              <ChevronsRightIcon />
              <H6>{data.title}</H6>
            </div>
            <P className="modal-padding-space">{data.para}</P>
          </Fragment>
        ))}
      </CommonModal>
    </Fragment>
  );
};
export default FullScreenModal;
