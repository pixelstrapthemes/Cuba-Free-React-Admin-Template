import { Col, Input, Label, Row } from "reactstrap";

export function CommonSearchBar({ onFilter, filterText }) {
  return (
    <Row className="align-items-center justify-content-end mb-2">
      <Col xs="auto">
        <Label>{"Search"}:</Label>
      </Col>
      <Col xs="auto" className="d-flex flex-row">
        <Input type="text" value={filterText} onChange={onFilter} />
      </Col>
    </Row>
  );
}
