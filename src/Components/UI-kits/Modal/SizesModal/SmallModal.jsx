import React, { Fragment, useState } from "react";
import { Btn, H6, P } from "../../../../AbstractElements";
import { ChevronsRightIcon } from "../../../../CommonComponent/SvgIcons";
import { fullScreenModalData } from "../../../../Data/UiKitsData/ModalData";
import { SmallModalTitle } from "../../../../Constant";
import CommonModal from "../Common/CommonModal";

const SmallModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Fragment>
      <Btn color="primary" onClick={toggle}>
        {SmallModalTitle}
      </Btn>
      <CommonModal
        toggler={toggle}
        isOpen={modal}
        title={SmallModalTitle}
        bodyClass="dark-modal open-main-modal"
        modalClass="modal-sm"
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

export default SmallModal;
