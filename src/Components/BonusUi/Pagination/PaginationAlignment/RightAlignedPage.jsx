import React from "react";
import { Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { Href, Next, Previous } from "../../../../Constant";

const RightAlignedPage = () => {
  return (
    <Pagination listClassName="justify-content-end pagin-border-success pagination-success">
      <PaginationItem>
        <PaginationLink href={Href} previous>
          {Previous}
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href}>{"i"}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href}>{"ii"}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href}>{"iii"}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href} next>
          {Next}
        </PaginationLink>
      </PaginationItem>
    </Pagination>
  );
};
export default RightAlignedPage;
