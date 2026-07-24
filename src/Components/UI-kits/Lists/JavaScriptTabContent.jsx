import React from "react";
import { Col, TabContent, TabPane } from "reactstrap";
import JavaScriptHomeTabContent from "./JavaScriptHomeTabContent";
import JavaScriptProfileTabContent from "./JavaScriptProfileTabContent";
import JavaScriptContactTabContent from "./JavaScriptContactTabContent";
import JavaScriptSettingTabContent from "./JavaScriptSettingTabContent";

const JavaScriptTabContent = ({ isActive }) => {
  return (
    <Col sm={8}>
      <TabContent activeTab={isActive} className="main-tab-content">
        <TabPane
          className={`fade list-behaviors ${isActive === 1 ? "show" : ""}`}
          tabId={1}
        >
          <JavaScriptHomeTabContent />
        </TabPane>
        <TabPane
          className={`fade dark-list ${isActive === 2 ? "show" : ""}`}
          tabId={2}
        >
          <JavaScriptProfileTabContent />
        </TabPane>
        <TabPane className={`fade ${isActive === 3 ? "show" : ""}`} tabId={3}>
          <JavaScriptContactTabContent />
        </TabPane>
        <TabPane className={`fade ${isActive === 4 ? "show" : ""}`} tabId={4}>
          <JavaScriptSettingTabContent />
        </TabPane>
      </TabContent>
    </Col>
  );
};
export default JavaScriptTabContent;
