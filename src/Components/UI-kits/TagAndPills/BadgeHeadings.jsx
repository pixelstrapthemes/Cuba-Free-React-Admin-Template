import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import { BadgeHeadingTitle, CheckoutHeading, Inbox, Latest, Login, Logout, Trending } from '../../../Constant';
import { Badges, H1, H2, H3, H4, H5, H6 } from '../../../AbstractElements';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const BadgeHeadings = () => {
   return (
     <Col sm={12} xl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={BadgeHeadingTitle} subTitle={<>All html headings, <code>&lt;{"h1"}&gt;</code> through <code>&lt;{"h6"}&gt;</code> are available in <code>{".badge"}</code> tags.</>} />
         <CardBody>
           <H1 className='badge-heading'>
             {'Badge Heading 1'}
             <Badges color='primary'>{Latest}</Badges>
           </H1>
           <H2 className='badge-heading'>
             {'Badge Heading 2'}
             <Badges color='secondary'>{Trending}</Badges>
           </H2>
           <H3 className='badge-heading'>
             {'Badge Heading 3'}
             <Badges color='success'>{CheckoutHeading}</Badges>
           </H3>
           <H4 className='badge-heading'>
             {'Badge Heading 4'}
             <Badges color='warning'>{Inbox}</Badges>
           </H4>
           <H5 className='badge-heading'>
             {'Badge Heading 5'}
             <Badges color='danger'>{Login}</Badges>
           </H5>
           <H6 className='badge-heading pb-0'>
             {'Badge Heading 6'}
             <Badges color='dark'>{Logout}</Badges>
           </H6>
         </CardBody>
       </Card>
     </Col>
   );
}
export default BadgeHeadings;
