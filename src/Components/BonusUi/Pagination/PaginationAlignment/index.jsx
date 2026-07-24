import React from "react";
import { Card, CardBody, Col } from "reactstrap";
import {
  PaginationAlignmentText1,
  PaginationAlignmentTitle,
} from "../../../../Constant";
import LeftAlignedPage from "./LeftAlignedPage";
import CenterAlignedPage from "./CenterAlignedPage";
import RightAlignedPage from "./RightAlignedPage";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

const PaginationAlignment = () => {
  return (
    <Col xxl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={PaginationAlignmentTitle}
          subTitle={
            <>
              {PaginationAlignmentText1}{" "}
              <code>{".justify-content-center:."}</code>
            </>
          }
        />
        <CardBody className="pagination-main-wrapper">
          <LeftAlignedPage />
          <CenterAlignedPage />
          <RightAlignedPage />
        </CardBody>
      </Card>
    </Col>
  );
};
export default PaginationAlignment;
