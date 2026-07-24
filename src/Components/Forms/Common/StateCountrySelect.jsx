import { useState } from "react";
import Select from "react-select";
import { FormFeedback, Label } from "reactstrap";
import { LooksGood, SelectStateFeed } from "../../../Constant";

const options = [
  { label: "U.K" },
  { label: "India" },
  { label: "U.S" },
];
const StateCountrySelect = ({formData,setFormData,span, title, colClass }) => {
  const [isTouched, setIsTouched] = useState(false);
  const[validate, setValidate]= useState(false);
  const handleChange = (option) => {
    setFormData(option);
    setIsTouched(true);
    setValidate(true);
  };
  const isInvalid = (!formData || !isTouched);
  return (
    <div className={colClass}>
      <Label>{title}{span && <span className="txt-danger">{'*'}</span>}</Label>
      <Select options={options} value={formData} onChange={handleChange} className={`${isInvalid ? "is-invalid" : ""} ${validate && formData ? 'is-valid':''}`} isInvalid={isInvalid}/>
      {isInvalid && (<FormFeedback>{SelectStateFeed}</FormFeedback>)}
      {validate && formData && (<FormFeedback valid>{LooksGood}</FormFeedback> )}
    </div>
  );
};
export default StateCountrySelect;
