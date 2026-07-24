import React from 'react';
import { Card, CardBody, Col, Table } from 'reactstrap';
import { Code, ColoredHeadings, Heading } from '../../../../Constant';
import CommonHeaderWithPara from '../../../../CommonComponent/CommonHeaderWithPara';
import ColoredTag from './ColoredTag';

const ColoredHeading = () => {
   return (
     <Col xxl={6}>
       <Card className='height-equal'>
         <CommonHeaderWithPara heading={ColoredHeadings} subTitle={<>All HTML Headings, <code>&lt;{"h1"}&gt;</code> through <code>&lt;{"h6"}&gt;</code>, are available</>} />
        <CardBody>
           <div className='table-responsive'>
             <Table className='mb-0 typography-table'>
               <thead>
                 <tr>
                   <th className='pt-0'>{Code}</th>
                   <th className='pt-0'>{Heading}</th>
                 </tr>
               </thead>
               <ColoredTag />
             </Table>
           </div>
         </CardBody>
       </Card>
     </Col>
   );
}
export default ColoredHeading;
