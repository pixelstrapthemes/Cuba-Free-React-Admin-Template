import React, { useState, useEffect } from "react";
import { Form } from "reactstrap";
import SearchInput from "./SearchInput";
import { menuList } from "../../../Data/LayoutSidebarData/SidebarMenuList";
import SearchResult from "./SearchResult";

export default function FullSearch({ isSearchOpen, toggleSearch }) {
  const [mainmenu] = useState(menuList);
  const [searchValue, setSearchValue] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [searchResultEmpty, setSearchResultEmpty] = useState(false);

  const handleSearchKeyword = (keyword) => {
    const items = [];

    const searchMenu = (menuItems, parentIcon = "") => {
      menuItems.forEach((menuItem) => {
        const itemWithIcon = { ...menuItem, icon: menuItem.icon || parentIcon };
        if (
          menuItem.title.toLowerCase().includes(keyword) &&
          menuItem.type === "link"
        ) {
          items.push(itemWithIcon);
        }
        if (menuItem.menu) {
          searchMenu(menuItem.menu, itemWithIcon.icon);
        }
      });
    };

    searchMenu(mainmenu);

    checkSearchResultEmpty(items);
    setSearchValue(keyword);
    setSearchResult(items);
  };
  const checkSearchResultEmpty = (items) => {
    setSearchResultEmpty(items.length === 0);
  };
  useEffect(() => {
    if (searchValue.trim() !== "") {
      document.body.classList.add("offcanvas");
    } else {
      document.body.classList.remove("offcanvas");
    }
    return () => {
      document.body.classList.remove("offcanvas");
    };
  }, [searchValue]);

  return (
    <Form
      className={`form-inline search-full col ${isSearchOpen ? "open" : ""}`}
    >
      <div className="form-group w-100">
        <div className="Typeahead Typeahead--twitterUsers">
          <SearchInput
            value={searchValue}
            onChange={handleSearchKeyword}
            onClose={toggleSearch}
          />
          <SearchResult results={searchResult} isEmpty={searchResultEmpty} />
        </div>
      </div>
    </Form>
  );
}
