import React, { Fragment } from 'react';
import { PaginationItem, PaginationLink } from 'reactstrap';
import { Href } from '../../../../Constant';

const PageWithActiveLists = () => {
  return (
    <Fragment>
      <PaginationItem>
        <PaginationLink href={Href}>{'1'}</PaginationLink>
      </PaginationItem>
      <PaginationItem active>
        <PaginationLink href={Href} >{'2'}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href}>{'3'}</PaginationLink>
      </PaginationItem>
    </Fragment>
  );
};
export default PageWithActiveLists;
