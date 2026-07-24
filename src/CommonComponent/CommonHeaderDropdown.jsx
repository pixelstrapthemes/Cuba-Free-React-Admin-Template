import { useState } from "react";
import { CardHeader, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";
import { H5, P } from "../AbstractElements";

const CommonHeaderWithDropDown = ({ start, data, end, heading, dropDownList, headerClassName, dropDownTitle, divClass, headingClassName, caret, dropDownClass, dropDownIcon }) => {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen(!open);
  };
  return (
    <CardHeader className={headerClassName ? headerClassName : ""}>
      <div className="header-top">
        <H5 className={headingClassName ? headingClassName : ""}>{heading}</H5>
        <div className={divClass ? divClass : ""}>
          <Dropdown isOpen={open} toggle={toggle} className={dropDownClass ? dropDownClass : ""}>
            <DropdownToggle color="transparent" caret={caret ? true : false}>
              {dropDownIcon ? <i className="icon-more-alt" /> : dropDownTitle}
            </DropdownToggle>
            <DropdownMenu end={end ? true : false}>
              {dropDownList.map((item, index) => (
                <DropdownItem key={index}>{item}</DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      {data && (
        <div className="d-flex align-items-center f-light mt-1">
          <P className="mb-0">{"cro09hjgnbfdfsdfdsfds4uhjiff..."}</P>
          <i className="fa fa-clipboard ms-2"></i>
        </div>
      )}
    </CardHeader>
  );
};

export default CommonHeaderWithDropDown;
