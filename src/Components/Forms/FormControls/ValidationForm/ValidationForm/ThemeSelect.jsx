import { Col, FormFeedback, Input} from "reactstrap";

const ThemeSelect = () => {

    return (
    <Col xs={12}>
      <Input type="select">
        <option value="">{'Select Your Favorite Pixelstrap theme'}</option>
        <option value="1">{'Cuba'}</option>
        <option value="2">{'Tivo'}</option>
        <option value="3">{'Wingo'}</option>
      </Input>
      <FormFeedback className="invalid-feedback">{'Invalid select feedback'}</FormFeedback>
    </Col>
  );
};
export default ThemeSelect;
