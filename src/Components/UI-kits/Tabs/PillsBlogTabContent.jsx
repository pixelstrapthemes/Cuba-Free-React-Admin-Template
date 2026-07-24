import React from 'react';
import { Image, P } from '../../../AbstractElements';
import { PillsTabBlogEmText, PillsTabBlogPara } from '../../../Constant';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const PillsBlogTabContent = () => {
   return (
       <div className='pt-3 d-flex align-items-center gap-3 pills-blogger'>
         <div className='blog-wrapper'>
           <Image className='blog-img' src={`${dynamicImage(`dashboard-2/headphones.png`)}`} alt='head-phone' />
         </div>
         <div className='blog-content'>
           <P>
             <em className='txt-danger fw-bold'>{PillsTabBlogEmText} </em> {PillsTabBlogPara}
           </P>
         </div>
       </div>
   );
}
export default PillsBlogTabContent;
