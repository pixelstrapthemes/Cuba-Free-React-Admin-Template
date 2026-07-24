import React from 'react';
import { Card, CardBody, CardHeader, Col } from 'reactstrap';
import { H5, Image} from '../../../AbstractElements';
import { Href, PaperNote, ViewProject } from '../../../Constant';
import PaperNoteContent from './PaperNoteContent';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const PaperNoteCard = () => {
   return (
     <Col xxl={5} lg={8} md={11} className='box-col-8 col-ed-6'>
       <Card className='papernote-wrap'>
         <CardHeader className='card-no-border'>
           <div className='header-top'>
             <H5>{PaperNote}</H5>
             <a className='f-light d-flex align-items-center' href={Href}>
               {ViewProject}
               <i className="f-w-700 icon-arrow-top-right"/>
             </a>
           </div>
         </CardHeader>
         <CardBody className='pt-0'>
           <Image className='banner-img img-fluid' src={dynamicImage(`dashboard/papernote.jpg`)} alt='multicolor background' />
           <PaperNoteContent />
         </CardBody>
       </Card>
     </Col>
   );
}
export default PaperNoteCard;
