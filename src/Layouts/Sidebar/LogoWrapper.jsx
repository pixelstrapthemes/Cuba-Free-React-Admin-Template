import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '../../AbstractElements';
import {FiGrid} from 'react-icons/fi';
import CustomizerContext from '../../Context/Customizer';
import { dynamicImage } from '../../CommonComponent/CommonImage';

const LogoWrapper = () => {
  const { toggleSidebar, setToggleSidebar } = useContext(CustomizerContext);
  const toggle = () => {setToggleSidebar(!toggleSidebar)}
  
  return (
    <div className='logo-wrapper'>
      <Link to={`${process.env.PUBLIC_URL}/dashboard/default`}>
        <Image className='img-fluid for-light' src={dynamicImage(`logo/logo.png`)} alt='logo'/>
        <Image className='img-fluid for-dark' src={dynamicImage(`logo/logo_dark.png`)} alt='logo'/>
      </Link>
      <div className='back-btn' onClick={toggle}>
        <i className='fa fa-angle-left'></i>
      </div>
      <div className='toggle-sidebar' onClick={toggle}>
          <FiGrid className='sidebar-toggle status_toggle middle'/>
      </div>
    </div>
  );
};

export default LogoWrapper;
