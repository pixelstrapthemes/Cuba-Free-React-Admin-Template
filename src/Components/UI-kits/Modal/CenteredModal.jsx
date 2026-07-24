import React, { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { CenteredBodyHead, CenteredBodyPara, CenteredModalTitle, Close, VerticallyCentered,} from "../../../Constant";
import { Btn, H4, Image, LI, P, UL } from "../../../AbstractElements";
import { dynamicImage } from "../../../CommonComponent/CommonImage";
import CommonModal from "./Common/CommonModal";

const CenteredModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  return (
    <Col xl={4}>
      <Card>
        <CommonHeaderWithPara
          heading={CenteredModalTitle}
          subTitle={<>Use the <code>{".modal-dialog-centered"}</code> through centered modal. and set <code>{"data-bs-target"}</code>.</>}
        />
        <CardBody>
          <Btn color="success" onClick={toggle}>
            {VerticallyCentered}
          </Btn>
          <CommonModal isOpen={modal} toggler={toggle} center={true}>
            <div className="modal-toggle-wrapper">
              <UL className="modal-img simple-list">
                <LI>
                  <Image
                    src={`${dynamicImage(`gif/danger.gif`)}`}
                    className="m-auto"
                    alt="error"
                  />
                </LI>
              </UL>
              <H4 className="text-center pb-2">{CenteredBodyHead}</H4>
              <P className="text-center">{CenteredBodyPara}</P>
              <Btn color="secondary" className="d-flex m-auto" onClick={toggle}>
                {Close}
              </Btn>
            </div>
          </CommonModal>
        </CardBody>
      </Card>
    </Col>
  );
};
export default CenteredModal;
