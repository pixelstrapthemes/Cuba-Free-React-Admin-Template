import React, { useContext, useState } from 'react';
import { Row } from 'reactstrap';
import CustomizerContext from '../../Context/Customizer';
import HeaderLogo from './HeaderLogo';
import LeftHeader from './LeftHeader/index';
import RightHeader from './RightHeader';
import FullSearch from './FullSearch';

const Header = () => {
  const { toggleSidebar } = useContext(CustomizerContext);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };
  return (
    <div className={`page-header ${toggleSidebar ? 'close_icon' : ''}`}>
      <Row className='header-wrapper m-0'>
        {isSearchOpen && <FullSearch toggleSearch={toggleSearch} isSearchOpen={isSearchOpen}/>}
        <HeaderLogo />
        <LeftHeader />
        <RightHeader toggleSearch={toggleSearch} />
      </Row>
    </div>
  );
};

export default Header;
