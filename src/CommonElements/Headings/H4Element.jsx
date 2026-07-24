import React from 'react';

const H4 = (props) => {
  return <h4 {...props} style={props.style}>{props.children}</h4>;
};
export default H4;
