import React, { Fragment, useState } from 'react';
import { useEffect } from 'react';

const Loader = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShow(false);
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [show]);
  return (
    <Fragment>
      {show && (
        <div className='loader-wrapper'>
          <div className='loader-index'><span></span></div>
        </div>
      )}
    </Fragment>
  );
};
export default Loader;
