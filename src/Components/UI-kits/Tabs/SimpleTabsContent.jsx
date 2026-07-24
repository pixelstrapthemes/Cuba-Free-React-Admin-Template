import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import { Image, LI, P, UL } from '../../../AbstractElements';
import { simpleContactTabsData, simpleProfileTabsData,} from '../../../Data/UiKitsData/TabsData';
import { SimpleHomeEmText, SimpleHomeTabPara1, SimpleHomeTabPara2 } from '../../../Constant';
import { dynamicImage } from '../../../CommonComponent/CommonImage';

const SimpleTabsContent = ({ isActive}) => {
   return (
     <TabContent activeTab={isActive}>
      <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
         <P className="pt-3">{SimpleHomeTabPara1}<em className="txt-danger">{SimpleHomeEmText}</em>{SimpleHomeTabPara2}</P>
      </TabPane>
      <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
        <div className='pt-3 mb-0'>
          <div className='flex-space flex-wrap align-items-center'>
            <Image className='tab-img' src={`${dynamicImage(`avtar/3.jpg`)}`} alt='profile' />
            <UL className='simple-list d-flex flex-column gap-1'>
              {simpleProfileTabsData.map((list) => (
                <LI key={list.id}>
                  <strong>{list.strongText}</strong> {list.text}
                </LI>
              ))}
            </UL>
          </div>
        </div>
      </TabPane>
      <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
      <UL className='simple-list pt-3 d-flex flex-column gap-1'>
        {simpleContactTabsData.map((item)=>(
            <LI key={item.id}>{item.para ? item.para : ''} 
             <strong>{item.strongText}</strong> {item.text}
            </LI>
        ))}
        </UL>
      </TabPane>
    </TabContent>
   );
}
export default SimpleTabsContent;
