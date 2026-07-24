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
  PaginationIconsParagraph,
  PaginationWithIconsTitle,
} from "../../../Constant";
import IconPaginationLists from "./Common/IconPaginationLists";
import CommonHeaderWithPara from "../../../CommonComponent/CommonHeaderWithPara";

const PaginationWithIcons = () => {
  return (
    <Col md={6}>
      <Card className="height-equal">
        <CommonHeaderWithPara
          heading={PaginationWithIconsTitle}
          subTitle={PaginationIconsParagraph}
        />
        <CardBody className="pagination-main-wrapper">
          <Pagination listClassName="pagination-secondary pagin-border-secondary">
            <PaginationItem>
              <PaginationLink href={Href} first></PaginationLink>
            </PaginationItem>
            <IconPaginationLists />
            <PaginationItem>
              <PaginationLink href={Href} last></PaginationLink>
            </PaginationItem>
          </Pagination>
        </CardBody>
      </Card>
    </Col>
  );
};
export default PaginationWithIcons;
