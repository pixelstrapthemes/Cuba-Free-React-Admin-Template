import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  And,
  ContextualClassesText1,
  ContextualClassesTitle,
  ContextualEmText,
  ContextualPrimaryText,
  SmallClass,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import { contextualClassesData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const ContextualClasses = () => {
  return (
    <Col xxl={6} sm={12} col={12}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={ContextualClassesTitle}
          subTitle={
            <>
              {ContextualClassesText1} <code>{".list-light-*"}</code>
              {And} <code>{"txt-*."}</code>
            </>
          }
        />
        <CardBody>
          <UL className="main-list-wrapper">
            <LI className="list-group-item-action list-light-primary">
              {ContextualPrimaryText}
              <em className="txt-primary fw-bold"> {ContextualEmText}</em>{" "}
              {SmallClass}.
            </LI>
            {contextualClassesData.map((items) => (
              <LI
                className={`list-group-item-action list-light-${items.color}`}
                key={items.id}
              >
                {items.text1}
                <em className={`txt-${items.color} fw-bold`}>
                  {" "}
                  {items.emText}
                </em>{" "}
                {items.text2}.
              </LI>
            ))}
          </UL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ContextualClasses;
