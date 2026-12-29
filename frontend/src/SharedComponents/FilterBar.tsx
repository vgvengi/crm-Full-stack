import React from "react";
import { BiRightArrow } from "react-icons/bi";

function FilterBar() {
  return (
    <div className="flex flex-row">
      <div> contact seleted</div>
      <button className="flex flex-row">
        <BiRightArrow />
        Assign
      </button>
    </div>
  );
}

export default FilterBar;
