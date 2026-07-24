import { Fragment } from "react";
import { borderTabsData } from "../../../Data/UiKitsData/TabsData";
import { NavItem, NavLink } from "reactstrap";
import { Href } from "../../../Constant";

const BorderTabsNavList = ({ isActive, activeHandle }) => {
  return (
    <Fragment>
      {borderTabsData.map((data) => (
        <NavItem key={data.id}>
          <NavLink href={Href} className={`nav-link nav-border txt-info tab-info ${isActive === data.id && 'active'}`} onClick={() => activeHandle(data.id)}>
            <i className={`icofont icofont-${data.icon}`}></i>
            {data.title}
          </NavLink>
        </NavItem>
      ))}
    </Fragment>
  );
};
export default BorderTabsNavList;
