import { LI, UL } from '../../../AbstractElements';
import { javaScriptSettingsData } from '../../../Data/UiKitsData/ListsData';

const JavaScriptSettingTabContent = () => {
   return (
     <UL className='simple-list d-flex flex-column gap-2'>
       {javaScriptSettingsData.map((list) => (
         <LI key={list.id}>
           {list.strongText && <strong>{list.strongText}</strong>}
           {list.text}
         </LI>
       ))}
     </UL>
   );
}
export default JavaScriptSettingTabContent;
