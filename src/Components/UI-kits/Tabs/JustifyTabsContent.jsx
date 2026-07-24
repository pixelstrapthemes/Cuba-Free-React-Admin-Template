import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import { H6, Image, P } from '../../../AbstractElements';
import { justifyTabsData } from '../../../Data/UiKitsData/TabsData';

const JustifyTabsContent = ({isActive}) => {
   return (
     <TabContent activeTab={isActive}>
       {justifyTabsData.map((data) => (
         <TabPane key={data.id} className={`fade ${isActive === data.id ? 'show' : ''}`} tabId={data.id}>
           <div className='designer-details'>
             {data.tabs.map((item) => (
               <div className='designer-profile' key={item.id}>
                 <div className='designer-wrap'>
                   <Image className='designer-img' src={item.image} alt='profile' />
                   <div className='designer-content'>
                     <H6>{item.name}</H6>
                     <P>{item.number}</P>
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </TabPane>
       ))}
     </TabContent>
   );
}
export default JustifyTabsContent;
