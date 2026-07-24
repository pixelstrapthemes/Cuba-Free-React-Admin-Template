import React from 'react';

const BlockQuotes = (props) => {
  return <blockquote {...props}>{props.children}</blockquote>;
};

export default BlockQuotes;
