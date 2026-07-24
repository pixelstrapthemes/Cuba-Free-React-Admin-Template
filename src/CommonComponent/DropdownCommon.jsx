import React, { useState } from "react";
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const DropdownCommon = ({end, icon = true, btn, options, color, toggleTitle, caret, dropdownClass }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggle = () => setDropdownOpen((prevState) => !prevState);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggle} className={dropdownClass ? dropdownClass : "icon-dropdown"}>
      <DropdownToggle {...btn} color={color} caret={caret ? true : false}>
        {icon && <i className="icon-more-alt"></i>}
        {!icon && toggleTitle}
      </DropdownToggle>
      <DropdownMenu end={end ? true : false}>
        {options.map((item, i) => (
          <DropdownItem key={i}>{item}</DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default DropdownCommon;
