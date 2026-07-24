const ConfigDB = {
    settings: {
      layout_type: 'ltr',
      layout_class: 'compact-wrapper',
      sidebar: {
        type: 'compact-wrapper',
        iconType: 'stroke-svg',
      },
      sidebar_setting: 'default-sidebar',
    },
  color: {
    primary_color: localStorage.getItem('default_color') || '#7366ff',
    secondary_color: localStorage.getItem('secondary_color') || '#f73164',
    success_color: localStorage.getItem('success_color') || '#51bb25',
    mix_background_layout: 'light',
  },
  router_animation: 'fadeIn',
  }
export default ConfigDB;

