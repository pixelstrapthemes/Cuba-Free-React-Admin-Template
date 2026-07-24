import React, { Fragment, useCallback, useState } from 'react';
import { Breadcrumbs } from '../../../AbstractElements';
import { ICOIconTitle, IconsTitle } from '../../../Constant';
import { Container, Row } from 'reactstrap';
import { icoIconData } from '../../../Data/Icon/IcoIconData';
import CommonIcoIcon from './CommonIcoIcon';
import IconMarkUp from '../Common/IconMarkUp';

const IcoIconContainer = () => {
  const [iconTag, setIconTag] = useState('');
  const [icon, setIcon] = useState('');
  const [iconFClass, setIconFClass] = useState('');
  const callback = useCallback((tag) => {
    setIconTag({
      iconTag: '<i className="icofont icofont-' + tag + '"></i>',
    });
    setIcon({
      icon: 'icofont icofont-' + tag + ' fa-2x',
    });
    setIconFClass({
      iconFClass: 'icofont icofont-' + tag,
    });
  });
  return (
    <Fragment>
      <Breadcrumbs pageTitle={ICOIconTitle} parent={IconsTitle} title={ICOIconTitle} />
      <Container fluid>
        <Row>
          {icoIconData.map((data, i) => (
            <CommonIcoIcon key={i} title={data.title} iconType={data.icons} parentCallback={callback} />
          ))}
        </Row>
      </Container>
      <IconMarkUp iconTag={iconTag} icon={icon} iconFClass={iconFClass} />
    </Fragment>
  );
};
export default IcoIconContainer;
