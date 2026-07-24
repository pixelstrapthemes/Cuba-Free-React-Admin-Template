import React from 'react';
import { Progress } from 'reactstrap';

const ProgressBar = (props) => {
  return <Progress {...props}>{props.children}</Progress>;
};
export default ProgressBar;
