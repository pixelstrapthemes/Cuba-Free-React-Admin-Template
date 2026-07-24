import React from "react";
import { CardBody } from "reactstrap";
import { H6, Image, LI, P, UL } from "../../../AbstractElements";
import { borderTabsInboxData } from "../../../Data/UiKitsData/TabsData";
import { MaterialTabInboxEmText, MaterialTabInboxEmail, MaterialTabInboxName, MaterialTabInboxPara } from "../../../Constant";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const BorderInboxTabs = () => {
  return (
    <CardBody className="pb-0 px-0">
      <div className="main-inbox">
        <div className="header-inbox">
          <div className="header-left-inbox">
            <div className="inbox-img">
              <Image src={`${dynamicImage(`ecommerce/06.jpg`)}`} alt="profile" />
            </div>
            <div className="inbox-content">
              <H6>{MaterialTabInboxName}</H6>
              <P className="text-muted">{MaterialTabInboxEmail}</P>
            </div>
          </div>
          <UL className="simple-list flex-row header-right-inbox">
            {borderTabsInboxData.map((data) => (
              <LI key={data.id}>
                {data.time && <P>{data.time}</P>}
                {data.icon && <i className={`txt-danger icofont icofont-${data.icon}`}></i>}
              </LI>
            ))}
          </UL>
        </div>
        <div className="body-inbox mt-2">
          <div className="body-h-wrapper">
            <i className="me-2 tab-space icofont icofont-star"></i>
            <em>{MaterialTabInboxEmText}</em>
          </div>
          <P className="pt-2">{MaterialTabInboxPara}</P>
        </div>
      </div>
    </CardBody>
  );
};
export default BorderInboxTabs;
