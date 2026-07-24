import React from 'react';
import { Col, Media, Row } from 'reactstrap';
import { H6 } from '../../../AbstractElements';
import { featherIconsData } from '../../../Data/Icon/FeatherIconsData';
import * as featherIcons from 'feather-icons';

const FeatherIconsBody = ({ setIcon, setIconTag, setIconFClass }) => {
   const getIconTag = (tag) => {
     setIconTag({
       iconTag: '<i data-feather="' + tag + '"></i>',
     });
     setIcon({
      feathericon:  tag ,
     });
     setIconFClass({
       iconFClass: tag,
     });
   };
  return (
    <Row className='icon-lists feather-icons'>
      {featherIconsData.map((icon, i) => (
        <Col xs={12} sm={6} xl={4} key={i} onClick={() => getIconTag(icon)}>
          <Media>
          <div dangerouslySetInnerHTML={{__html:featherIcons.icons[icon].toSvg(icon)}}/>
            <Media body className='align-self-center'>
              <H6 className='mt-0'>{icon}</H6>
            </Media>
          </Media>
        </Col>
      ))}
    </Row>
  );
};
export default FeatherIconsBody;
