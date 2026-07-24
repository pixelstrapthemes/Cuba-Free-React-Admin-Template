import React from 'react';
import { Image, LI, P } from '../../../../AbstractElements';
import { Admin, EmayWalter } from '../../../../Constant';
import { BiChevronDown } from 'react-icons/bi';
import AdminDropdown from './AdminDropdown';
import { Media } from 'reactstrap';
import { dynamicImage } from '../../../../CommonComponent/CommonImage';

const AdminHeader = () => {
   return (
     <LI className='profile-nav onhover-dropdown pe-0 py-0'>
       <Media className='profile-media'>
         <Image src={dynamicImage(`dashboard/profile.png`)} className='b-r-10' />
         <Media body>
           <span>{EmayWalter}</span>
           <P className='mb-0 font-roboto'>
             {Admin}
             <BiChevronDown />
           </P>
         </Media>
       </Media>
       <AdminDropdown />
     </LI>
   );
}

export default AdminHeader;
