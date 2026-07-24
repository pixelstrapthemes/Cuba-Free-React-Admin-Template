import React, { useEffect, useState } from 'react';
import ConfigDB from '../../Config/ThemeConfig';
import { classes } from '../../Data/LayoutCustomizerData';
import Context from './index';

const CustomizerProvider = (props) => {
  const [layout, setLayout] = useState('compact-wrapper');
  const [layoutName, setLayoutName] = useState('');
  const [sidebarIconType, setSidebarIconType] = useState('');
  const [mix_background_layout, setMixBackgroundLayout] = useState('');
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const [mixLayout, setMixLayout] = useState(false);
  const [sidebarResponsive, setSidebarResponsive] = useState(false);
  const [IsOpen, setIsClose] = useState(false);

  useEffect(() => {
    const asPath = window.location.href.split('?').pop(); 
    const name = asPath.split('=').pop();
    if (name !== '' && !name?.includes('/')) {
        if (name?.includes('#')) {
            setLayoutName(name.replace(/#/, ''));
        }else {
            setLayoutName(name || '');
        }
    }
}, []);

useEffect(() => {
    classes.forEach((item, i) => {
        if (item.name === layoutName) {
            const newLayoutClass = item.class;
            ConfigDB.settings.layout_class = newLayoutClass;
            setLayout(newLayoutClass);
            const newQuery = `layout=${layoutName}`;
            const asPath = window.location.href.split('?').shift();
            const newUrl = asPath + '?' + newQuery;
            window.history.pushState(null, '', newUrl);
        }
    });
}, [layoutName]);

  //Set LTR,RTL,BOX Tyoe
  const addLayout = (layout) => {
    ConfigDB.settings.layout_type = layout;
    setLayout(layout);
};

  //Toggle sidebar
  const sideBarToogle = ()=> {
    setToggleSidebar(!toggleSidebar)
  }

  //Multiple Sidebar Layouts
  const addSidebarLayouts = (sidebar_layout) => {
    ConfigDB.settings.layout_class = sidebar_layout;
    setLayout(sidebar_layout);
};

  //SideBar Icon Sidebar
  const addSidebarIconType = (sidebar_Icon_Type) => {
    ConfigDB.settings.sidebar.iconType = sidebar_Icon_Type;
    setSidebarIconType(sidebar_Icon_Type);
};

  //Add Mix layouts like (dark , light ,...)
  const addMixBackgroundLayout = (mix_background_layout) => {
    ConfigDB.color.mix_background_layout = mix_background_layout;
    if (mix_background_layout !== 'light') {
        setMixLayout(false);
    } else {
        setMixLayout(true);
    }
    setMixBackgroundLayout(mix_background_layout);
};

  // Add Colors
  const addColor = (default_color, secondary_color) => {
    ConfigDB.color.primary_color = default_color;
    ConfigDB.color.secondary_color = secondary_color;
};

  const toggleSidebarResponsive = (toggle) => {
    setSidebarResponsive(toggle);
  };

  return (
    <Context.Provider
      value={{
        ...props,
        layout,
            setLayout,
            IsOpen,
            mixLayout,
            layoutName,
            sideBarToogle,
            mix_background_layout,
            setToggleSidebar,
            addLayout,
            toggleSidebar,
            setLayoutName,
            sidebarResponsive,
            sidebarIconType,
            setMixLayout,
            setIsClose,
            addSidebarLayouts,
            setSidebarResponsive,
            addSidebarIconType,
            addMixBackgroundLayout,
            toggleSidebarResponsive,
            addColor
      }}>
      {props.children}
    </Context.Provider>
  );
};

export default CustomizerProvider;
