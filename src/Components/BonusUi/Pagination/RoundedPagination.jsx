import React, { Fragment } from "react";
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
  RoundedPageText1,
  RoundedPaginationTitle,
} from "../../../Constant";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const RoundedPagination = () => {
  const value = [1, 2, "...", 20];
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={RoundedPaginationTitle}
          subTitle={
            <>
              {RoundedPageText1} <code>{"[.rounded-circle]"}</code>
            </>
          }
        />
        <CardBody className="pagination-main-wrapper">
          <Pagination listClassName="pagination-dark pagin-border-dark gap-2">
            <PaginationItem>
              <PaginationLink
                className="rounded-circle"
                href={Href}
                first
              ></PaginationLink>
            </PaginationItem>
            {value.map((item, i, arr) => (
              <Fragment key={i}>
                {i !== arr.length && (
                  <PaginationItem>
                    <PaginationLink className="rounded-circle" href={Href}>
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                )}
              </Fragment>
            ))}
            <PaginationItem>
              <PaginationLink
                className="rounded-circle"
                href={Href}
                last
              ></PaginationLink>
            </PaginationItem>
          </Pagination>
        </CardBody>
      </Card>
    </Col>
  );
};
export default RoundedPagination;
