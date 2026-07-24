import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  DisabledListName,
  DisabledListsTitle,
} from "../../../Constant";
import { Image, LI, UL } from "../../../AbstractElements";
import { disabledListData } from "../../../Data/UiKitsData/ListsData";
import { dynamicImage } from "../../../CommonComponent/CommonImage";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const DisabledList = () => {
  return (
    <Col xxl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={DisabledListsTitle}
          subTitle={<>Use <code>{".disabled"}</code> to a <code>{".list-group-item"}</code> to make it appear disabled.</>}
        />
        <CardBody>
          <UL className="main-list-wrapper">
            <LI className="list-group-item-action list-hover-primary active">
              <Image
                className="rounded-circle"
                src={`${dynamicImage(`user/1.jpg`)}`}
                alt="user"
                body={true}
              />
              {DisabledListName}
            </LI>
            {disabledListData.map((list) => (
              <LI
                className={`list-group-item-action ${list.class}`}
                key={list.id}
              >
                <Image
                  className="rounded-circle"
                  src={list.image}
                  alt="user"
                  body={true}
                />
                {list.name}
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DisabledList;
