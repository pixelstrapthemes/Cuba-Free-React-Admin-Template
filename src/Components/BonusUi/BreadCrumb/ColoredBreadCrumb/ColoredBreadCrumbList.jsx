import React, { Fragment } from 'react';
import { coloredBreadCrumbData } from '../../../../Data/BonusUiData/BreadCrumbData';
import { Breadcrumb, BreadcrumbItem } from 'reactstrap';
import { Href } from '../../../../Constant';

const ColoredBreadCrumbList = () => {
   return (
     <Fragment>
       {coloredBreadCrumbData.map((data) => (
         <Breadcrumb key={data.id} className={`breadcrumb-colored ${data.margin} bg-${data.color}`}>
           <BreadcrumbItem>
             <a className='fw-bold' href={Href}>
               {data.first}
             </a>
           </BreadcrumbItem>
           <BreadcrumbItem>
             <a className='fw-bold' href={Href}>
               {data.second}
             </a>
           </BreadcrumbItem>
           <BreadcrumbItem className='fw-bold' active>
             {data.third}
           </BreadcrumbItem>
         </Breadcrumb>
       ))}
     </Fragment>
   );
}
export default ColoredBreadCrumbList;
