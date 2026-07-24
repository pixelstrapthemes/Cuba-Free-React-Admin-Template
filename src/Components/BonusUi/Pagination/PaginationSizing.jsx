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
  AdditionalSizes,
  Href,
  Next,
  PaginationSizingTitle,
  Previous,
  UseTheText,
} from "../../../Constant";
import PaginationLists from "./Common/DefaultPaginationList";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const PaginationSizing = () => {
  const sizes = ["lg", "md", "sm"];
  return (
    <Col xxl={6}>
      <Card>
        <CommonHeaderWithPara
          heading={PaginationSizingTitle}
          subTitle={
            <>
              {UseTheText}{" "}
              <code>{"[pagination-lg/pagination-md/pagination-lg]"}</code>
              {AdditionalSizes}
            </>
          }
        />
        <CardBody className="pagination-main-wrapper">
          {sizes.map((item, i, arr) => (
            <Fragment key={i}>
              {i !== arr.length && (
                <Pagination
                  className={i !== 2 ? "m-b-30" : ""}
                  size={item}
                  listClassName="pagination-info pagin-border-info"
                >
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
              )}
            </Fragment>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};
export default PaginationSizing;
