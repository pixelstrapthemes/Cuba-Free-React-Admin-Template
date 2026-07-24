import React from "react";
import {
  Card,
  CardBody,
  Col,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";
import {
  Href,
  Next,
  PageWithActiveDisableText1,
  PageWithActiveDisableText2,
  PageWithActiveDisableTitle,
  Previous,
  UseTheText,
} from "../../../../Constant";
import PageWithActiveLists from "./PageWithActiveLists";
import CommonHeaderWithPara from "../../../../CommonComponent/CommonHeaderWithPara";

const PageWithActiveDisable = () => {
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={PageWithActiveDisableTitle}
          subTitle={
            <>
              {UseTheText} <code>{".disabled"}</code>
              {PageWithActiveDisableText1} <code>{".active"}</code>{" "}
              {PageWithActiveDisableText2}
            </>
          }
        />
        <CardBody className="pagination-main-wrapper">
          <Pagination listClassName="pagination-success pagin-border-success">
            <PaginationItem disabled>
              <PaginationLink href={Href} previous>
                {" "}
                {Previous}{" "}
              </PaginationLink>
            </PaginationItem>
            <PageWithActiveLists />
            <PaginationItem>
              <PaginationLink href={Href} next>
                {Next}
              </PaginationLink>
            </PaginationItem>
          </Pagination>
        </CardBody>
      </Card>
    </Col>
  );
};
export default PageWithActiveDisable;
