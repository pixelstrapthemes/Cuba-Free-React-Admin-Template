import React from 'react';
import { TabContent, TabPane } from 'reactstrap';
import MaterialStyleUserTable from './MaterialStyleUserTable';
import MaterialStyleDescriptionTable from './MaterialStyleDescriptionTable';
import MaterialStyleReviewTable from './MaterialStyleReviewTable';

const MaterialStyleTabContent = ({isActive}) => {
   return (
     <TabContent activeTab={isActive}>
       <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
         <MaterialStyleUserTable />
       </TabPane>
       <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
         <MaterialStyleDescriptionTable />
       </TabPane>
       <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
         <MaterialStyleReviewTable />
       </TabPane>
     </TabContent>
   );
}
export default MaterialStyleTabContent;
