import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import enCommon from './en/common.json'
import zhTWCommon from './zh-TW/common.json'

const resources = {
  en: {
    // translation: '', // 默认命名空间
    common: enCommon,
  },
  'zh-TW': {
    // translation: '', // 默认命名空间
    common: zhTWCommon,
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',

  interpolation: {
    escapeValue: false,
  },
})

export default i18n
