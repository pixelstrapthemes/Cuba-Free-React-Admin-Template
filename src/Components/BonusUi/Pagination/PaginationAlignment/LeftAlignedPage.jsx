import React from 'react';
import { Pagination, PaginationItem, PaginationLink } from 'reactstrap';
import { Href, Next, Previous } from '../../../../Constant';
import PaginationLists from '../Common/DefaultPaginationList';

const LeftAlignedPage = () => {
   return (
     <Pagination className='m-b-30' listClassName='pagin-border-warning pagination-warning'>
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
   );
}
export default LeftAlignedPage;
