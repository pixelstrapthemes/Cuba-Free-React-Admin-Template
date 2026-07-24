import { X } from "react-feather";
import { Input } from "reactstrap";

export default function SearchInput({ value, onChange, onClose }) {
  return (
    <div className="u-posRelative">
      <Input className="Typeahead-input w-100" plaintext id="demo-input" type="search" placeholder="Search Cuba .." 
            value={value} onChange={(e) => onChange(e.target.value)}
      />
      <div className="spinner-border Typeahead-spinner" role="status">
        <span className="sr-only">{"Loading..."}</span>
      </div>
      <X className="close-search" onClick={onClose} />
    </div>
  );
}
