import React from 'react';
import { Input, Label, TabContent, TabPane } from 'reactstrap';
import { Image, LI, P, UL } from '../../../AbstractElements';
import { dynamicImage } from '../../../CommonComponent/CommonImage';
import { iconProfileTabsData } from '../../../Data/UiKitsData/TabsData';
import { EmailAddress, IconContactTabPara, IconHomeTabPara } from '../../../Constant';

const IconTabsContent = ({ isActive }) => {
  return (
    <TabContent activeTab={isActive}>
      <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
        <P className='pt-3'>{IconHomeTabPara}</P>
      </TabPane>
      <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
        <div className='pt-3 mb-0'>
          <div className='flex-space flex-wrap align-items-center'>
            <Image className='tab-img' src={`${dynamicImage(`avtar/7.jpg`)}`} alt='profile' />
            <UL className='simple-list d-flex flex-column gap-1'>
              {iconProfileTabsData.map((list) => (
                <LI key={list.id}>
                  <strong>{list.strongText}</strong> {list.text}
                </LI>
              ))}
            </UL>
          </div>
        </div>
      </TabPane>
      <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
        <P className='pt-3'>{IconContactTabPara}</P>
        <Label>{EmailAddress}</Label>
        <Input type='email' placeholder='youremail@gmail.com' />
      </TabPane>
    </TabContent>
  );
};
export default IconTabsContent;
