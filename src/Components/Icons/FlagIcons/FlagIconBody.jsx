import { Col, Media, Row } from 'reactstrap';
import { H5, H6 } from '../../../AbstractElements';
import { flagIconData } from '../../../Data/Icon/FlagIconData';

const FlagIconBody = ({ setIcon, setIconTag, setIconFClass }) => {
  const getIconTag = (tag) => {
    setIconTag({
      iconTag: '<i className="flag-icon flag-icon-' + tag.abbreviation + '"></i>',
    });
    setIcon({
      icon: 'fi fi-' + tag.abbreviation + ' fa-3x',
    });
    setIconFClass({
      iconFClass: 'flag-icon flag-icon-' + tag.abbreviation,
    });
  };
  return (
    <Row className='icon-lists flag-icons'>
      {flagIconData.map((icon, i) => (
        <Col xs={12} sm={6} xl={4} key={i} onClick={() => getIconTag(icon)}>
          <Media>
            <i className={`flag-icon fi fi-${icon.abbreviation}`}></i>
            <Media body className='align-self-center'>
              <H5>{icon.abbreviation}</H5>
              <H6 className='mt-0'>{icon.name}</H6>
            </Media>
          </Media>
        </Col>
      ))}
    </Row>
  );
};
export default FlagIconBody;
