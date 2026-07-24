import React, { useState } from 'react';
import { LI } from '../../../AbstractElements';
import SVG from '../../../CommonComponent/CommonSvgIcons';

const DarkMode = () => {
  const [moonLight, setMoonLight] = useState(false);

  const toggleMode = (light) => {
    if(light){
      document.body.classList.remove("dark-only");
      document.body.classList.add("light");
      setMoonLight(!moonLight);
    } else {
      document.body.classList.remove("light");
      document.body.classList.add("dark-only");
      setMoonLight(!moonLight);
    }
  }
   return (
     <LI>
       <div className={`mode ${moonLight ? 'active':''}`} onClick={() => toggleMode(moonLight)}>
         <SVG iconId='moon'/>
       </div>
     </LI>
   );
}
export default DarkMode;
