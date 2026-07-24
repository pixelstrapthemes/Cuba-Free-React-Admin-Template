import Select from "react-select";
import { FormFeedback, Label } from "reactstrap";
import { LooksGood } from "../../../Constant";

const options = [
  { value: "uk", label: "U.K" },
  { value: "india", label: "India" },
  { value: "thailand", label: "Thailand" },
  { value: "new-york", label: "New York" }
];

const DropItem = ({selectedOption,setSelectedOption, validate,tip, colClass,className }) => {
  const handleChange = (option) => {
    setSelectedOption(option);
  };
  return (
    <div className={colClass}>
      <Label htmlFor="state">{'State'}</Label>
      <Select id="state" options={options} value={selectedOption} onChange={handleChange} className={className} />
      {validate && !selectedOption && (<FormFeedback tooltip={tip}>{'Please select a valid state.'}</FormFeedback>)}
      {validate && selectedOption && (<FormFeedback tooltip={tip} valid>{LooksGood}</FormFeedback> )}
    </div>
  );
};
export default DropItem;