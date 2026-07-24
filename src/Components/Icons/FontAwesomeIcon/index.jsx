import { Fragment, useCallback, useState } from 'react';
import { FontAwesomeIcon, IconsTitle } from '../../../Constant';
import { Breadcrumbs } from '../../../AbstractElements';
import { Container, Row } from 'reactstrap';
import CommonFontAwesome from './CommonFontAwesome';
import { fontAwesomeData } from '../../../Data/Icon/FontAwesomeIconData';
import IconMarkUp from '../Common/IconMarkUp';

const FontAwesomeContainer = () => {
  const [iconTag, setIconTag] = useState('');
  const [icon, setIcon] = useState('');
  const [iconFClass, setIconFClass] = useState('');
  const callback = useCallback((tag) => {
    setIconTag({
      iconTag: '<i className="fa fa-' + tag + '"></i>',
    });
    setIcon({
      icon: 'fa fa-' + tag + ' fa-2x',
    });
    setIconFClass({
      iconFClass: 'fa fa-' + tag,
    });
  });
  return (
    <Fragment>
      <Breadcrumbs pageTitle={FontAwesomeIcon} parent={IconsTitle} title={FontAwesomeIcon} />
      <Container fluid>
        <Row>
          {fontAwesomeData.map((data, i) => (
            <CommonFontAwesome key={i} iconType={data.data} title={data.title} parentCallback={callback} />
          ))}
        </Row>
      </Container>
      <IconMarkUp iconTag={iconTag} icon={icon} iconFClass={iconFClass} />
    </Fragment>
  );
};
export default FontAwesomeContainer;
