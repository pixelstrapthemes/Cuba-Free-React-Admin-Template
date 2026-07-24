import React from 'react';
import { Breadcrumb, BreadcrumbItem, Card, CardBody, Col } from 'reactstrap';
import { Href, VariationBreadCrumbText1, VariationBreadCrumbText2, VariationBreadCrumbTitle } from '../../../Constant';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const VariationBreadCrumb = () => {
   return (
     <Col sm={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={VariationBreadCrumbTitle} subTitle={<>{VariationBreadCrumbText1} <code>{'.breadcrumb'}</code>
            {VariationBreadCrumbText2}</>} />
         <CardBody className='breadcrumb-space'>
           <Breadcrumb listClassName='breadcrumb-no-divider mb-0 gap-2'>
             <BreadcrumbItem className='ps-0 mb-1 mb-xl-0' tag='a' href={Href}> {'Home ->'} </BreadcrumbItem>
             <BreadcrumbItem className='ps-0 mb-1 mb-xl-0' tag='a' href={Href}> {'Tables ->'} </BreadcrumbItem>
             <BreadcrumbItem className='ps-0 mb-1 mb-xl-0' tag='a' href={Href}> {'Bootstrap Tables ->'} </BreadcrumbItem>
             <BreadcrumbItem className='ps-0' tag='span' active> {'Basic Tables'} </BreadcrumbItem>
           </Breadcrumb>
         </CardBody>
       </Card>
     </Col>
   );
}
export default VariationBreadCrumb;
