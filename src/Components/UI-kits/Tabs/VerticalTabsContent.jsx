import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import { LI, P, UL } from '../../../AbstractElements';
import { VerticalTabHomeEmText, VerticalTabHomePara1, VerticalTabHomePara2 } from '../../../Constant';
import { VerticalTabsContentData } from '../../../Data/UiKitsData/TabsData';

const VerticalTabsContent = ({isActive}) => {
   return (
     <TabContent activeTab={isActive}>
       <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
         <P>
           {VerticalTabHomePara1}
           <em className='txt-danger'>{VerticalTabHomeEmText}</em> {VerticalTabHomePara2}
         </P>
       </TabPane>
       {VerticalTabsContentData.map((data)=>(
       <TabPane key={data.id} className={`fade ${isActive === data.id ? 'show' : ''}`} tabId={data.id}>
          {data.content.map((item, i)=> (
         <UL key={i} className={`simple-list d-flex flex-column gap-1 ${item.class ? item.class: ''}`}>
            <LI >{item.strongText && <strong>{item.strongText} </strong>} {item.list}
            </LI>
         </UL>
          ))}
       </TabPane>
       ))}
     </TabContent>
   );
}
export default VerticalTabsContent;
