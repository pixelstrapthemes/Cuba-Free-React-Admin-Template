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
  DefaultPaginationText1,
  DefaultPaginationTitle,
  Href,
  Next,
  Previous,
} from "../../../Constant";
import PaginationLists from "./Common/DefaultPaginationList";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const DefaultPagination = () => {
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={DefaultPaginationTitle}
          subTitle={
            <>
              {DefaultPaginationText1}{" "}
              <code>{'aria-label="Search results pages".'}</code>
            </>
          }
        />
        <CardBody className="pagination-main-wrapper">
          <Pagination listClassName="pagination-primary pagin-border-primary">
            <PaginationItem>
              <PaginationLink href={Href} previous>
                {Previous}
              </PaginationLink>
            </PaginationItem>
            <PaginationLists />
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
export default DefaultPagination;
