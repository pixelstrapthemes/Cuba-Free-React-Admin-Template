import React, { useContext } from "react";
import { Col } from "reactstrap";
import { FiAlignCenter } from "react-icons/fi";
import CustomizerContext from "../../Context/Customizer";
import { Link } from "react-router-dom";
import { Image } from "../../AbstractElements";
import { dynamicImage } from "../../CommonComponent/CommonImage";

const HeaderLogo = () => {
  const { toggleSidebar, setToggleSidebar } = useContext(CustomizerContext);

  return (
    <Col xs="auto" className="header-logo-wrapper p-0">
      <div className="logo-wrapper">
        <Link to={`${process.env.PUBLIC_URL}/dashboard/default`}>
          <Image
            className="img-fluid for-light"
            src={dynamicImage(`logo/logo.png`)}
            alt="logo" width={100} height={100}
          />
          <Image
            className="img-fluid for-dark"
            src={dynamicImage(`logo/logo_dark.png`)}
            alt="logo" width={100} height={100}
          />
        </Link>
      </div>
      <div
        className="toggle-sidebar"
        defaultChecked="checked"
        onClick={() => setToggleSidebar(!toggleSidebar)}
      >
        <FiAlignCenter
          className="sidebar-toggle status_toggle middle"
          id="sidebar-toggle"
        />
      </div>
    </Col>
  );
};
export default HeaderLogo;
