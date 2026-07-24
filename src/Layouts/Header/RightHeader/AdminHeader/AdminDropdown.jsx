import { Link } from 'react-router-dom';
import { LI, UL } from '../../../../AbstractElements';
import { adminData } from '../../../../Data/LayoutHeaderData/RightHeaderData/RightHeaderData';
import { FiLogOut } from 'react-icons/fi';
import { Href } from '../../../../Constant';

const AdminDropdown = () => {
  const logout = () => {
    localStorage.clear();
  }
   return (
     <UL className='profile-dropdown onhover-show-div simple-list'>
       {adminData.map((data, i) => (
         <LI key={i} >
           <Link to={Href}>
             {data.icon}
             <span>{data.text}</span>
           </Link>
         </LI>
       ))}
        <LI onClick={logout}>
           <Link to={`${process.env.PUBLIC_URL}/login`}>
             <FiLogOut/>
             <span>{'LOG OUT'}</span>
           </Link>
        </LI>
     </UL>
   );
}

export default AdminDropdown;
