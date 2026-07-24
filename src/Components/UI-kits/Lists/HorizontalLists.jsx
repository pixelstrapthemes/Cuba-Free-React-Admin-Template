import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  HorizontalListItems,
  HorizontalListsTitle,
  Product,
} from "../../../Constant";
import { LI, UL } from "../../../AbstractElements";
import { horizontalListsData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const HorizontalLists = () => {
  return (
    <Col xxl={6} sm={12} className="box-col-12">
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={HorizontalListsTitle}
          subTitle={<>Use <code>{".list-group-horizontal"}</code> to change the layout of list group items from vertical to horizontal across all breakpoints <code>{".list-group-horizontal-[sm/md/lg/xl/xxl]."}</code>.</>}
        />
        <CardBody>
          <div className="horizontal-list-wrapper dark-list main-list-wrapper">
            <UL className="fw-bold list-group-horizontal-sm pb-2">
              <LI className="border-left-primary">{Product} </LI>
              {HorizontalListItems.map((item, i) => (
                <LI key={i}>{item}</LI>
              ))}
            </UL>
            {horizontalListsData.map((item) => (
              <UL
                key={item.id}
                className={`fw-bold list-group-horizontal-${item.size} ${
                  item.padding ? item.padding : ""
                }`}
              >
                {item.lists.map((list) => (
                  <LI key={list.id} className={list.color ? list.color : ""}>
                    {list.text}
                  </LI>
                ))}
              </UL>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default HorizontalLists;
