import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import { P } from '../../../AbstractElements';
import { MaterialTabHomePara, MaterialTabSettingPara, MaterialTabSettingText } from '../../../Constant';
import MaterialLeftProfileTab from './MaterialLeftProfileTab';
import MaterialLeftInboxTab from './MaterialLeftInboxTab';

const MaterialLeftTabsContent = ({isActive}) => {
   return (
     <TabContent activeTab={isActive}>
       <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
         <P>{MaterialTabHomePara}</P>
       </TabPane>
       <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
         <MaterialLeftProfileTab />
       </TabPane>
       <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
         <MaterialLeftInboxTab />
       </TabPane>
       <TabPane className={`fade ${isActive === 4 ? 'show' : ''}`} tabId={4}>
         <P><strong>{MaterialTabSettingText} </strong> {MaterialTabSettingPara}</P>
       </TabPane>
     </TabContent>
   );
}
export default MaterialLeftTabsContent;
