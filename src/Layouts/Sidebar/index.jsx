import { useContext, useState } from "react";
import { ArrowLeft, ArrowRight } from "react-feather";
import LogoWrapper from "./LogoWrapper";
import SidebarNav from "./SidebarNav";
import CustomizerContext from "../../Context/Customizer";
import ConfigDB from "../../Config/ThemeConfig";
import LogoIconWrapper from "./LogoIconWrapper";

const Sidebar = () => {
  const [margin, setMargin] = useState(0);
  const [leftArrow, setLeftArrow] = useState(true);
  const [rightArrow, setRightArrow] = useState(false);
  const { toggleSidebar, sidebarIconType } = useContext(CustomizerContext);
  const sideBarIcon = sidebarIconType || ConfigDB.settings.sidebar.iconType;
  const wrapper = ConfigDB.settings.sidebar.type;
  const scrollToRight = () => {
    if (margin === 0) {
      setMargin((margin) => (margin += -1000));
      setLeftArrow(false);
    } else if (margin === -1000) {
      setMargin((margin) => (margin += -1000));
    } else if (margin === -2000) {
      setMargin((margin) => (margin += -1000));
      setRightArrow(true);
    }
  };
  const scrollToLeft = () => {
    if (margin === -1000) {
      setMargin(0);
      setLeftArrow(true);
      setRightArrow(false);
    } else if (margin === -2000) {
      setMargin((margin) => (margin -= -1000));
    } else if (margin === -3000) {
      setMargin((margin) => (margin -= -1000));
      setRightArrow(false);
    }
  };
  return (
    <div className={`sidebar-wrapper ${toggleSidebar ? "close_icon" : ""}`} sidebar-layout={sideBarIcon}>
      <div>
        <LogoWrapper />
        <LogoIconWrapper />
        <nav className="sidebar-main">
          <div className={`left-arrow ${leftArrow ? "disabled" : ""}`} id="left-arrow" onClick={scrollToLeft}>
            <ArrowLeft />
          </div>
          <div id="sidebar-menu" style={{ position: "inherit", ...(wrapper === "horizontal-wrapper" ? { marginLeft: margin + "px" } : { margin: "0px" }) }}>
            <SidebarNav />
          </div>
          <div className={`right-arrow ${rightArrow ? "disabled" : ""}`} onClick={scrollToRight}>
            <ArrowRight />
          </div>
        </nav>
      </div>
    </div>
  );
};
export default Sidebar;
