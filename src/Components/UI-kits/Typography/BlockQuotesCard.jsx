import React from 'react';
import { Card, CardBody, Col } from 'reactstrap';
import CommonHeaderWithPara from '../../../CommonComponent/CommonHeaderWithPara';
import { BlockQuotesBodyName, BlockQuotesBodyParagraph, BlockQuotesEndText,BlockQuotesTitle, The } from '../../../Constant';
import { BlockQuotes, P } from '../../../AbstractElements';
import { blockquoteData } from '../../../Data/UiKitsData/TypographyData';

const BlockQuotesCard = () => {
   return (
     <Col sm={12}>
       <Card className='overflow-hidden'>
         <CommonHeaderWithPara heading={BlockQuotesTitle} subTitle={<>{The} <code>&lt;{'blockquote'}&gt;</code> {BlockQuotesEndText}</>} />
         <CardBody>
           <div className='figure d-block dark-blockquote'>
             <BlockQuotes className='light-card mb-2'>
               <P className='mb-0 txt-dark'>{BlockQuotesBodyParagraph}</P>
               <span className='blockquote-footer pt-3'>{BlockQuotesBodyName}</span>
             </BlockQuotes>
           </div>
           {blockquoteData.map((data) => (
             <div key={data.id} className={`figure d-block dark-blockquote ${data.figureClass ? data.figureClass : ''}`}>
               <BlockQuotes className={`light-card mb-2 ${data.blockquoteClass ? data.blockquoteClass : ''}`}>
                 <P className='mb-0 txt-dark'>{data.para}</P>
                 <span className='blockquote-footer pt-3'>{data.name}</span>
               </BlockQuotes>
             </div>
           ))}
         </CardBody>
       </Card>
     </Col>
   );
}
export default BlockQuotesCard;
