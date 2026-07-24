import { CardHeader } from "reactstrap";
import { H4, H5 } from "../AbstractElements";

const CommonHeader = ({ heading, headerClassName, headingClassName, span, spanClass, smallHeading,smallHeadClass }) => {
  return (
    <CardHeader className={headerClassName ? headerClassName : ""}>
      {smallHeading ? <H5 className={smallHeadClass ? smallHeadClass:""}>{smallHeading}</H5> : 
        <H4 className={headingClassName ? headingClassName : ""}>{heading}</H4>}
      {span && <span className={spanClass ? spanClass : ""}>{span}</span>}
    </CardHeader>
  );
};
export default CommonHeader;
