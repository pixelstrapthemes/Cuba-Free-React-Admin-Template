import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  ScrollableListDays,
  ScrollableListEmail,
  ScrollableListName,
  ScrollableListsTitle,
} from "../../../Constant";
import { H6, Image, LI, P, UL } from "../../../AbstractElements";
import ScrollableListContent from "./ScrollableListContent";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const ScrollableList = () => {
  return (
    <Col xxl={4}>
      <Card>
        <CommonHeaderWithPara
          heading={ScrollableListsTitle}
          subTitle={<>Use the property <code>{"overflow:auto"}</code> through scrollable lists.</>}
        />
        <CardBody>
          <UL className="main-lists-content scrollbar-wrapper scrollbar-wrapper1 main-list-wrapper">
            <LI className="list-group-item-action active list-hover-primary">
              <div className="list-wrapper gap-0">
                <Image
                  className="list-img"
                  src={`${dynamicImage(`user/9.jpg`)}`}
                  alt="profile"
                />
                <div className="list-content">
                  <H6>{ScrollableListName}</H6>
                  <P>{ScrollableListEmail}</P>
                  <small>{ScrollableListDays}</small>
                </div>
              </div>
            </LI>
            <ScrollableListContent />
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ScrollableList;
