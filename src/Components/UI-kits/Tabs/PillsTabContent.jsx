import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import { LI, P, UL } from '../../../AbstractElements';
import { PillsTabAboutPara } from '../../../Constant';
import { pillsTabContactData } from '../../../Data/UiKitsData/TabsData';
import PillsBlogTabContent from './PillsBlogTabContent';

const PillsTabContent = ({ isActive }) => {
  return (
    <TabContent activeTab={isActive}>
      <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
        <P className='pt-3'>{PillsTabAboutPara}</P>
      </TabPane>
      <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
        <UL className='simple-list d-flex flex-column gap-1 pt-3'>
          {pillsTabContactData.map((item) => (
            <LI key={item.id}>
              {item.strongText && <strong>{item.strongText} </strong>} {item.list}
            </LI>
          ))}
        </UL>
      </TabPane>
      <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
        <PillsBlogTabContent />
      </TabPane>
    </TabContent>
  );
};
export default PillsTabContent;
