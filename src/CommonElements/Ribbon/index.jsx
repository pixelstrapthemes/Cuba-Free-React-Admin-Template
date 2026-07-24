import React, { Fragment } from 'react';

const Ribbon = (props) => {
  const { children } = props;
  return (
    <Fragment>
      <div {...props}>{children}</div>
    </Fragment>
  );
};
export default Ribbon;
