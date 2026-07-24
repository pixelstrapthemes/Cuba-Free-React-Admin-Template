import React from "react";
import { Btn, H4, Image, LI, P, UL } from "../../../../AbstractElements";
import {
  AlreadyLeaving,
  Register,
  ToggleModal2Para,
  ToggleModal2Text,
  YesLogOut,
} from "../../../../Constant";
import { dynamicImage } from "../../../../CommonComponent/CommonImage";
import { Link } from "react-router-dom";

const ToggleModal2 = ({ toggleModal2 }) => {
  return (
    <div className="modal-toggle-wrapper">
      <UL className="modal-img simple-list">
        <LI>
          <Image
            src={`${dynamicImage(`gif/logout.gif`)}`}
            className="m-auto"
            alt="logout"
          />
        </LI>
      </UL>
      <H4 className="pt-3 text-center">{AlreadyLeaving}</H4>
      <P className="text-center">{ToggleModal2Para}</P>
      <span className="d-block text-center mb-4 leave-member">
        {ToggleModal2Text}
        <Link to={`${process.env.PUBLIC_URL}/auth/sign-up`}>{Register}</Link>
      </span>
      <Btn color="dark" className="d-flex m-auto" onClick={toggleModal2}>
        {YesLogOut}
      </Btn>
    </div>
  );
};
export default ToggleModal2;
