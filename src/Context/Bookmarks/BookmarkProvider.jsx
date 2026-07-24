import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Context from './index';
import { BookmarkApi } from '../../api';

const BookmarkProvider = (props) => {
  const [bookmark, setBookmark] = useState([]);
  const [mybookmarkData, setMybookmarkData] = useState([]);
  const [activeTabs, setActiveTabs] = useState('1');
  const [editRow, setEditRow] = useState({});
  const [editImgUrl, setEditImgUrl] = useState();
  const [gridView, setGridView] = useState(true);

  useEffect(() => {
    const getBookmarkdata = async () => {
      try {
        const response = await axios.get(BookmarkApi);
        setBookmark(response.data);
      }catch (error) {
        console.log('Error fetching bookmarks:', error);
      }
    };
    getBookmarkdata();
  }, []);
  const addNewBookmark = (bookmarkData, img_url) => {
    const bookmarkTemp = {
      id: bookmark.length + 1,
      fillStar: false,
      image: img_url,
      title: bookmarkData.title,
      website_url: bookmarkData.url,
      description: bookmarkData.description,
      collection: bookmarkData.collection,
    };
    setBookmark((prev) => [...prev, bookmarkTemp]);
  };
  const updateBookmark = (id, updatedData, img_url) => {
    const bookmarkTemp = {
      id: id,
      fillStar: updatedData.fillStar,
      image: img_url,
      title: updatedData.title,
      website_url: updatedData.url,
      description: updatedData.description,
      collection: updatedData.collection,
    };
    setBookmark(bookmark.map((item) => (item.id === id ? bookmarkTemp : item)));
  };
  const removebookmark = (id) => {
    setBookmark((prev) => prev.filter((data) => data.id !== id));
  };
  const mybookmark = (mybookmarkdata) => {
    setMybookmarkData((prev) => [...prev, mybookmarkdata]);
  };
  const updateMybookmark = (id, updateMydata, img_url) => {
    const bookmarkTemp = {
      id: id,
      fillStar: updateMydata.fillStar,
      image: img_url,
      title: updateMydata.title,
      website_url: updateMydata.url,
      description: updateMydata.description,
      collection: updateMydata.collection,
    };
    setMybookmarkData(
      mybookmarkData.map((item) => (item.id === id ? bookmarkTemp : item))
    );
  };
  const removeMybookmark = (id) => {
    setMybookmarkData((prev) => prev.filter((data) => data.id !== id));
  };
  return (
    <Context.Provider
      value={{
        ...props, bookmark, mybookmarkData, activeTabs, editRow, editImgUrl, gridView, 
        setGridView, setEditRow, setActiveTabs, setEditImgUrl, mybookmark, updateBookmark, 
        removebookmark, addNewBookmark, updateMybookmark, removeMybookmark,
      }}>
      {props.children}
    </Context.Provider>
  );
};
export default BookmarkProvider;
