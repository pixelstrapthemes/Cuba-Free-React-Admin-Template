import React, { Fragment } from "react";
import { PaginationItem, PaginationLink } from "reactstrap";
import { Href } from "../../../../Constant";

const IconPaginationLists = ({ itemClass }) => {
  const value = [1, 2, 3, "...", 20];
  return (
    <>
      {value.map((item, i, arr) => (
        <Fragment key={i}>
          {i !== arr.length && (
            <PaginationItem>
              <PaginationLink className={itemClass} href={Href}>
                {item}
              </PaginationLink>
            </PaginationItem>
          )}
        </Fragment>
      ))}
    </>
  );
};
export default IconPaginationLists;
