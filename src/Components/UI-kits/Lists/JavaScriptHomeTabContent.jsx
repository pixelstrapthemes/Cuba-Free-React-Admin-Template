import { Fragment } from 'react';
import { javaScriptHomeData } from '../../../Data/UiKitsData/ListsData';
import { Image, P } from '../../../AbstractElements';

const JavaScriptHomeTabContent = () => {
   return (
     <Fragment>
       {javaScriptHomeData.map((data) => (
         <div className='d-flex mb-xl-4 list-behavior-1' key={data.id}>
           <div className='flex-shrink-0'>
             <Image className='tab-img img-fluid' src={data.image} alt='home' />
           </div>
           <div className='flex-grow-1'>
             <P className={data.class}>{data.para}</P>
           </div>
         </div>
       ))}
     </Fragment>
   );
}
export default JavaScriptHomeTabContent;
