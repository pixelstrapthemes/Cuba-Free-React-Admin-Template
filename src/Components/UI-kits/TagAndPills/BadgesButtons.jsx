import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  BadgesButtonsTitle,
  Messages,
} from "../../../Constant";
import { Badges, Btn } from "../../../AbstractElements";
import { MailIcon } from "../../../CommonComponent/SvgIcons";
import { badgesButtonsData } from "../../../Data/UiKitsData/TagAndPillsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const BadgesButtons = () => {
  return (
    <Col sm={12} xl={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={BadgesButtonsTitle}
          subTitle={<><code>{".badge"}</code> can be used as part of <code>{".btn"}</code> to provide a icons.</>}
        />
        <CardBody>
          <div className="badge-spacing flex-column align-items-start">
            <Btn color="primary" className="d-flex align-items-center">
              {Messages}
              <Badges
                color=" "
                className="rounded-circle btn-p-space text-dark ms-2 badge-light"
              >
                <MailIcon />
              </Badges>
            </Btn>
            {badgesButtonsData.map((data) => (
              <Btn
                key={data.id}
                color={data.buttonClass}
                className="d-flex align-items-center"
              >
                {data.text}
                <Badges
                  color=" "
                  className="rounded-circle btn-p-space text-dark ms-2 badge-light"
                >
                  {data.icon}
                </Badges>
              </Btn>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default BadgesButtons;
