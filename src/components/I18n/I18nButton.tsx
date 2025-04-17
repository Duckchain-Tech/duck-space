import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { twMerge } from 'tailwind-merge'

import Button from '@/components/Button'

import SvgI18n from './images/icon-i18n.svg'

const LANGUAGES = [
  { key: 'en', name: 'English' },
  { key: 'zh-TW', name: '中文 (繁體)' },
]

export default function I18nButton() {
  const [visible, setVisible] = useState(false)

  return (
    <div className={twMerge('relative', visible && 'z-10')}>
      <Button className="bg-transparent" onClick={() => setVisible(true)}>
        <SvgI18n className="h-6 w-6" fill="black" />
      </Button>
      <Menu visible={visible} onHide={() => setVisible(false)} />
    </div>
  )
}

interface MenuProps {
  visible: boolean
  onHide: () => void
}

function Menu({ visible, onHide }: MenuProps) {
  const { i18n } = useTranslation()

  if (!visible) return

  const onSwitch = (lang: string) => {
    i18n.changeLanguage(lang)
    onHide()
  }

  return (
    <div className="absolute -left-9 w-28 pt-2 text-white">
      <ul className="relative z-10 overflow-hidden whitespace-nowrap rounded-lg bg-[rgba(0,0,0,.5)] text-center text-base leading-10">
        {LANGUAGES.map((language) => (
          <li
            key={language.key}
            className="cursor-pointer hover:bg-[rgba(0,0,0,.1)]"
            onClick={() => onSwitch(language.key)}
          >
            {language.name}
          </li>
        ))}
      </ul>
      <div
        className="fixed bottom-0 left-0 right-0 top-0 z-0"
        onClick={onHide}
      ></div>
    </div>
  )
}
