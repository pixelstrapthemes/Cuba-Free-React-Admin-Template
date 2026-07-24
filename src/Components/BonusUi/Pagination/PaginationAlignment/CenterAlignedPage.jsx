import React from 'react';
import { Pagination, PaginationItem, PaginationLink } from 'reactstrap';
import { Href, Next, Previous } from '../../../../Constant';

const CenterAlignedPage = () => {
  return (
    <Pagination className='m-b-30' listClassName='justify-content-center pagin-border-danger pagination-danger'>
      <PaginationItem>
        <PaginationLink href={Href} previous>{Previous}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href}>{'I'}</PaginationLink>
      </PaginationItem>
       <PaginationItem active>
        <PaginationLink href={Href}>{'II'}</PaginationLink>
      </PaginationItem>
       <PaginationItem >
        <PaginationLink href={Href}>{'III'}</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href={Href} next>{Next}</PaginationLink>
      </PaginationItem>
    </Pagination>
  );
};
export default CenterAlignedPage;
