import React, { Fragment, useState } from "react";
import { Btn, H6, P } from "../../../../AbstractElements";
import { ExtraLargeModalTitle } from "../../../../Constant";
import { fullScreenModalData } from "../../../../Data/UiKitsData/ModalData";
import { ChevronsRightIcon } from "../../../../CommonComponent/SvgIcons";
import CommonModal from "../Common/CommonModal";

const ExtraLargeModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Fragment>
      <Btn color="info" onClick={toggle}>
        {ExtraLargeModalTitle}
      </Btn>
      <CommonModal
        toggler={toggle}
        isOpen={modal}
        title={ExtraLargeModalTitle}
        modalClass="modal-xl"
        bodyClass="dark-modal open-main-modal"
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
export default ExtraLargeModal;
