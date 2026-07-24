import { useState } from "react";
import { Col, Input, Row } from "reactstrap";

export function CommonSearchBar({ data, setFilteredData, positionClass }) {
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    const lowerCaseSearchText = searchText.toLowerCase();
    const newFilteredData = data.filter((item) => {
      for (const field in item) {
        if (item.hasOwnProperty(field)) {
          const fieldValue = String(item[field]).toLowerCase();
          if (fieldValue.includes(lowerCaseSearchText)) {
            return true;
          }
        }
      }
      return false;
    });
    setFilteredData(newFilteredData);
  };
  return (
    <Row className={positionClass ? positionClass : "justify-content-end"}>
      <Col xs="auto">
        <Input type="text" value={searchText} placeholder="Search..." onChange={(e) => setSearchText(e.target.value)} onKeyUp={handleSearch} />
      </Col>
    </Row>
  );
}
