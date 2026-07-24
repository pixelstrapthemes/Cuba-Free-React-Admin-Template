import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  Freelance,
  NumberedBadgeListName,
  NumberedBadgeListsTitle,
} from "../../../Constant";
import { Badges, LI, OL } from "../../../AbstractElements";
import { numberedBadgeListData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const NumberedBadgeList = () => {
  return (
    <Col xxl={4} md={6}>
      <Card>
        <CommonHeaderWithPara
          heading={NumberedBadgeListsTitle}
          subTitle={<>Use the <code>{".list-group-numbered"}</code> modifier class to numbered list group items.Numbers are generated via CSS for better placement inside list group items.</>}
        />
        <CardBody>
          <OL className="list-group list-group-numbered badge-list main-list-wrapper">
            <LI>
              <div>{NumberedBadgeListName}</div>
              <Badges color="warning" className="rounded-pill p-2">
                {Freelance}
              </Badges>
            </LI>
            {numberedBadgeListData.map((list) => (
              <LI key={list.id}>
                <div>{list.name}</div>
                <Badges color={list.color} className="rounded-pill p-2">
                  {list.text}
                </Badges>
              </LI>
            ))}
          </OL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default NumberedBadgeList;
