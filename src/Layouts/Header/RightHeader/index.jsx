import React from "react";
import { Col } from "reactstrap";
import Languages from "./Languages";
import BookmarkHeader from "./HeaderBookmark/index";
import DarkMode from "./DarkMode";
import HeaderCart from "./HeaderCart/index";
import HeadNotifications from "./HeaderNotification";
import AdminHeader from "./AdminHeader";
import { LI, UL } from "../../../AbstractElements";
import SVG from "../../../CommonComponent/CommonSvgIcons";

const RightHeader = ({ toggleSearch }) => {
  return (
    <Col
      className="nav-right pull-right right-header p-0 ms-auto"
      xxl={7}
      xl={6}
      md={7}
      xs={8}
    >
      <UL className="nav-menus simple-list flex-row">
        <Languages />
        <LI>
          <span className="header-search">
            <SVG iconId="search" onClick={toggleSearch} />
          </span>
        </LI>
        <BookmarkHeader />
        <DarkMode />
        <HeaderCart />
        <HeadNotifications />
        <AdminHeader />
      </UL>
    </Col>
  );
};

export default RightHeader;
