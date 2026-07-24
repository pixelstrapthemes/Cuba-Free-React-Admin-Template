import { TabContent, TabPane } from 'reactstrap';
import { P} from '../../../AbstractElements';
import { BorderTabHomeEmText, BorderTabHomePara1, BorderTabHomePara2 } from '../../../Constant';
import BorderInboxTabs from './BorderInboxTabs';
import BorderContactTabs from './BorderContactTabs';

const BorderTabsContent = ({isActive}) => {
   return (
     <TabContent activeTab={isActive}>
       <TabPane className={`fade ${isActive === 1 ? 'show' : ''}`} tabId={1}>
         <P className='pt-3'>
           {BorderTabHomePara1}
           <em className='txt-danger'>{BorderTabHomeEmText}</em> {BorderTabHomePara2}
         </P>
       </TabPane>
       <TabPane className={`fade ${isActive === 2 ? 'show' : ''}`} tabId={2}>
        <BorderInboxTabs />
       </TabPane>
       <TabPane className={`fade ${isActive === 3 ? 'show' : ''}`} tabId={3}>
         <BorderContactTabs />
       </TabPane>
     </TabContent>
   );
}
export default BorderTabsContent;
