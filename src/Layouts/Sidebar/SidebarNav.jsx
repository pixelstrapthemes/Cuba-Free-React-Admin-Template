import React, { Fragment, useState } from "react";
import { menuList } from "../../Data/LayoutSidebarData/SidebarMenuList";
import { H6, LI, UL } from "../../AbstractElements";
import SidebarSubMenu from "./SidebarSubMenu";
import BackBtn from "./BackBtn";
import SimpleBar from "simplebar-react";

const SidebarNav = () => {
  const [isOpen, setIsOpen] = useState([]);
  const [pinedMenu, setPinedMenu] = useState([]);
  const hideMenu = (item) => {
    return item.menu.map((data) => data.title).every((titles) => pinedMenu.includes(titles));
  };
  return (
    <UL className="sidebar-links custom-scrollbar simple-list">
      <SimpleBar style={{ width: "80px", height: "450px" }}>
        <BackBtn />
        <LI className={`pin-title sidebar-main-title ${pinedMenu.length > 0 ? "show" : ""}`}>
          <div>
            <H6>{"Pinned"}</H6>
          </div>
        </LI>
        {menuList &&
          menuList.map((item, i) => (
            <Fragment key={i}>
              <LI className={`sidebar-main-title ${hideMenu(item) ? "d-none" : ""}`}>
                <div>
                  <H6 className="lan-1">{item.title}</H6>
                </div>
              </LI>
              <SidebarSubMenu menu={item.menu} isOpen={isOpen} setIsOpen={setIsOpen} level={0} pinedMenu={pinedMenu} setPinedMenu={setPinedMenu} />
            </Fragment>
          ))}
      </SimpleBar>
    </UL>
  );
};
export default SidebarNav;
