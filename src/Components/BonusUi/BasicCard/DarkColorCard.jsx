import React from 'react';
import { Card, CardBody, CardFooter, Col } from 'reactstrap';
import { DarkColorCardText1, DarkColorCardTitle, UseTheText } from '../../../Constant';
import { H6, Image, P } from '../../../AbstractElements';
import { dynamicImage } from '../../../CommonComponent/CommonImage';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';

const DarkColorCard = () => {
   return (
     <Col sm={12}>
       <Card>
         <CommonHeaderWithPara headingClassName='text-white' headerClassName='bg-dark' heading={DarkColorCardTitle} 
              subTitle={<>{UseTheText} <code>{'.bg-dark'}</code> {DarkColorCardText1}</>} />
         <CardBody className='bg-dark'>
           <div className='d-flex align-items-center gap-3 pills-blogger'>
             <div className='blog-wrapper'>
               <Image className='blog-img' src={dynamicImage(`dashboard-2/headphones.png`)} alt='head-phone' />
             </div>
             <div className='blog-content'>
               <P>
                 <em className='txt-danger fw-bold'>{'Smart headphones'} </em> 
                 {'— also called smart earbuds or hearable — are high-tech in-ear devices that do more than transmit audio. These headphones are usually wireless, and they can sync up with your phone, tablet, computer or other Bluetooth-enabled device. The main appeal of hearables is convenience, as they allow you to complete common tasks without directly accessing your phone or computer. Smart wireless headphones sync up to other devices using Bluetooth technology, and many of their features rely on data from your smartphone or computer.'}
               </P>
             </div>
           </div>
         </CardBody>
         <CardFooter className='bg-dark'>
           <H6 className='mb-0'>{'Card Footer'}</H6>
         </CardFooter>
       </Card>
     </Col>
   );
}
export default DarkColorCard;
