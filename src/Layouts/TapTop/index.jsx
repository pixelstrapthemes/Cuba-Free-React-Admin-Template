import React, { useEffect } from 'react';
import  {FaAngleDoubleUp} from 'react-icons/fa';
import { useState } from 'react';

const Taptop = () => {
  const [tapTopStyle, setTapTopStyle] = useState('none');

  const executeScroll = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (window.scrollY > 600) {
      setTapTopStyle('block');
    } else {
      setTapTopStyle('none');
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className='tap-top' style={{ display: tapTopStyle }}>
      <FaAngleDoubleUp onClick={() => executeScroll()} />
    </div>
  );
};

export default Taptop;
