import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  ListsWithNumbersItem1,
  ListsWithNumbersTitle,
} from "../../../Constant";
import { LI, OL } from "../../../AbstractElements";
import { listWithNumbersData } from "../../../Data/UiKitsData/ListsData";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const ListWithNumbers = () => {
  return (
    <Col xl={4} sm={12}>
      <Card>
        <CommonHeaderWithPara
          heading={ListsWithNumbersTitle}
          subTitle={<>Use the <code>{".list-group-numbered"}</code> to ordered wise print numbers.</>}
        />
        <CardBody>
          <OL className="list-group list-group-numbered main-list-wrapper">
            <LI className="txt-primary fw-bold">{ListsWithNumbersItem1}</LI>
            {listWithNumbersData.map((data) => (
              <LI className={`txt-${data.color} fw-bold`} key={data.id}>
                {data.text}
              </LI>
            ))}
          </OL>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ListWithNumbers;
