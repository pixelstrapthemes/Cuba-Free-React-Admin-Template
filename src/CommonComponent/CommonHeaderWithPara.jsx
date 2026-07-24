import { CardHeader } from "reactstrap";
import { H4, P } from "../AbstractElements";

const CommonHeaderWithPara = ({ heading, headerClassName, headingClassName='', subTitleClass='', subTitle}) => {
  return (
    <CardHeader className={headerClassName}>
      <H4 className={`mb-0 ${headingClassName}`}>{heading}</H4>
        <P className={`f-m-light mt-1 ${subTitleClass}`}>
          {subTitle}          
        </P>
    </CardHeader>
  );
};
export default CommonHeaderWithPara;
