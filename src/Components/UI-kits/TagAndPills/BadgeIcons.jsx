import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import { BadgeIconsTitle, Href } from "../../../Constant";
import { Badges } from "../../../AbstractElements";
import { DollarSignIcon } from "../../../CommonComponent/SvgIcons";
import { variationsData } from "../../../Data/UiKitsData/TagAndPillsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const BadgeIcons = () => {
  return (
    <Col sm={12} xl={6}>
      <Card>
        <CommonHeaderWithPara heading={BadgeIconsTitle} subTitle={<>Use the <code>{".badge"}</code> utility class to make more icons.</>}/>
        <CardBody>
          <div className="badge-spacing">
            <Badges color="primary" className="b-ln-height" href={Href}>
              <DollarSignIcon />
            </Badges>
            {variationsData.map((data) => (
              <Badges
                key={data.id}
                color={data.badgeClass}
                className={`b-ln-height ${
                  data.textClass ? data.textClass : ""
                }`}
                href={Href}
              >
                {data.icon && data.icon}
              </Badges>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BadgeIcons;
