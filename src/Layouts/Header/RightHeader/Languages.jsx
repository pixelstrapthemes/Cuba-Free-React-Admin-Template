import React, { useState } from 'react';
import { LI } from '../../../AbstractElements';
import { Deutsch, English, Español, Français, Português, لعربية, 简体中文 } from '../../../Constant';

const Languages = () => {
  const [langdropdown, setLangdropdown] = useState(false);
  const selected = 'en';

  const LanguageSelection = (language) => {
    setLangdropdown(!language);
  };
  return (
    <LI className='language-nav'>
      <div className={`translate_wrapper ${langdropdown ? 'active' : ''}`}>
        <div className='current_lang'>
          <div className='lang' onClick={() => LanguageSelection(langdropdown)}>
            <i className="flag-icon fi fi-us"></i>
            <span className='lang-txt'>{selected}</span>
          </div>
        </div>
        <div className={`more_lang ${langdropdown ? 'active' : ''}`}>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-us'></i>
            <span className='lang-txt'>
              {English}
              <span> {'(US)'}</span>
            </span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-de'></i>
            <span className='lang-txt'>{Deutsch}</span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-es'></i>
            <span className='lang-txt'>{Español}</span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-fr'></i>
            <span className='lang-txt'>{Français}</span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-pt'></i>
            <span className='lang-txt'>
              {Português}
              <span> {'(BR)'}</span>
            </span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-cn'></i>
            <span className='lang-txt'>{简体中文}</span>
          </div>
          <div className='lang' onClick={() => setLangdropdown(false)}>
            <i className='flag-icon fi fi-ae'></i>
            <span className='lang-txt'>
              {لعربية}
              <span> {'(ae)'}</span>
            </span>
          </div>
        </div>
      </div>
    </LI>
  );
};
export default Languages;