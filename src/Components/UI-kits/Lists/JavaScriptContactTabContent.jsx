import { LI, UL } from '../../../AbstractElements';
import { simpleContactTabsData } from '../../../Data/UiKitsData/TabsData';

const JavaScriptContactTabContent = () => {
   return (
     <UL className='simple-list d-flex flex-column gap-1'>
       {simpleContactTabsData.map((item) => (
         <LI key={item.id}>
           {item.para ? item.para : ''}
           <strong>{item.strongText}</strong> {item.text}
         </LI>
       ))}
     </UL>
   );
}
export default JavaScriptContactTabContent;
