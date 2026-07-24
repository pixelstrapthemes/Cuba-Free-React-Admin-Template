import { Fragment } from "react";
import { Card, CardBody } from "reactstrap";
import CommonHeader from "../../CommonComponent/CommonHeader";
import { Btn } from "../../AbstractElements";
import CommonButtonsToolTip from "./CommonButtonToolTip";

const CommonButtonsCard = ({
  commonButtonsData,
  title,
  subTitle,
  className,
  raised,
}) => {
  return (
    <Card>
      <CommonHeader smallHeading={title} span={subTitle} />
      <CardBody className="common-flex">
        {commonButtonsData.map((data, index) => (
          <Fragment key={index}>
            <Btn
              className={`${className ? className : ""} ${
                data.class ? data.class : ""
              } ${raised ? `btn-air-${data.airColor}`:''}`}
              outline={data.outline?true:false}
              active={data.active?true:false}
              disabled={data.disabled?true:false}
              size={data.size ? data.size : ""}
              id={`button-${data.id}`}
              color={data.color}
            >
              {data.title}
            </Btn>
            <CommonButtonsToolTip
              toolTipText={data.toolTipText}
              id={`button-${data.id}`}
            />
          </Fragment>
        ))}
      </CardBody>
    </Card>
  );
};
export default CommonButtonsCard;
