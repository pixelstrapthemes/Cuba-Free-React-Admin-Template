import React, { Fragment } from "react";
import { Col } from "reactstrap";
import { H6, LI, OL } from "../../../../AbstractElements";
import { OrderListTitle, UiKits } from "../../../../Constant";
import { orderListData } from "../../../../Data/UiKitsData/TypographyData";

const OrderList = () => {
  return (
    <Col md={6} xxl={4}>
      <div className="card-wrapper border rounded-3 h-100">
        <H6 className="sub-title fw-bold">{OrderListTitle}</H6>
        <OL className="order-list-wrapper">
          <LI>{UiKits}</LI>
          {orderListData.map((list) => (
            <Fragment key={list.id}>
              <LI>{list.title}</LI>
              <LI>
                <OL>{list.subList && list.subList.map((subList, i) => <LI key={i}>{subList.subTitle}</LI>)}</OL>
              </LI>
            </Fragment>
          ))}
        </OL>
      </div>
    </Col>
  );
};
export default OrderList;
