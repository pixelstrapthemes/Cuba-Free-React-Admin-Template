import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  CustomContentListBodyPara,
  CustomContentListEmail,
  CustomContentListFollowers,
  CustomContentListName,
  CustomContentListTime,
  CustomContentListsTitle,
} from "../../../Constant";
import { H6, Image, LI, P, UL } from "../../../AbstractElements";
import CustomContentListItems from "./CustomContentListItems";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";
import { dynamicImage } from "../../../CommonComponent/CommonImage";

const CustomContentList = () => {
  return (
    <Col md={12}>
      <Card>
        <CommonHeaderWithPara
          heading={CustomContentListsTitle}
          subTitle={<>Use the <code>{".list-group-item"}</code> through make custom design of all lists.</>}
        />
        <CardBody>
          <UL className="main-lists-content content-lists main-list-wrapper">
            <LI className="list-group-item-action active bg-primary">
              <div className="d-flex w-100 justify-content-between align-items-center">
                <div className="list-wrapper">
                  <Image
                    className="list-img"
                    src={`${dynamicImage(`user/1.jpg`)}`}
                    alt="profile"
                  />
                  <div className="list-content">
                    <H6>{CustomContentListName}</H6>
                    <P>{CustomContentListEmail}</P>
                  </div>
                </div>
                <small>{CustomContentListTime}</small>
              </div>
              <P className="mb-1">{CustomContentListBodyPara}</P>
              <small>{CustomContentListFollowers}</small>
            </LI>
            <CustomContentListItems />
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default CustomContentList;
