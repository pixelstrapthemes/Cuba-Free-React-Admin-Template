import React, { Fragment, useState } from 'react';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'reactstrap';
import { Href } from '../../../Constant';
import { Btn } from '../../../AbstractElements';

const CommonDropdown = ({ buttonColor,caret, options, groupClass, buttonText,buttonClass, title, color, direction ,button, dropdownClass, menuClass }) => {
  const [dropdown, setDropdown] = useState(false);
  const dropdownToggle = () => setDropdown(!dropdown);
  return (
    <div className={`btn-group ${groupClass?groupClass:''}`}>
      {button && <Btn color={color}>{title}</Btn>}
      <Dropdown isOpen={dropdown} toggle={dropdownToggle} className={dropdownClass} direction={direction}>
        <DropdownToggle caret={caret?true:false} color={buttonColor} className={buttonClass}>{buttonText}</DropdownToggle>
        <DropdownMenu className={menuClass}>
          {options.map((item, i) => (
            <Fragment key={i}>
             <DropdownItem  href={Href}>{item.label}</DropdownItem>
             {item.dropdownDivider && i <options.length - 1 && <DropdownItem divider/>}
            </Fragment>
          ))}
        </DropdownMenu>
      </Dropdown>
    </div>
  );
};
export default CommonDropdown;
