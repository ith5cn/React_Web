import { useEffect } from 'react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import { BrowserRouter } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AppRoutes from '@/routes'
import useAppStore from '@/store/useAppStore'

function App() {
  const { i18n } = useTranslation()
  const primaryColor = useAppStore((state) => state.primaryColor)
  const locale = useAppStore((state) => state.locale)
  const antdLocale = locale === 'en-US' ? enUS : zhCN

  useEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale)
    }
  }, [i18n, locale])

  return (
    <ConfigProvider
      locale={antdLocale}
      theme={{
        token: {
          colorPrimary: primaryColor,
          colorLink: primaryColor,
          colorLinkActive: primaryColor,
          colorLinkHover: primaryColor,
        },
      }}
    >
      <style>
        {`:root {
          --ith5-primary-color: ${primaryColor};
          --ith5-primary-bg: color-mix(in srgb, ${primaryColor} 10%, white);
          --ith5-primary-hover-bg: color-mix(in srgb, ${primaryColor} 16%, white);
          --ith5-primary-shadow: color-mix(in srgb, ${primaryColor} 16%, transparent);
        }`}
      </style>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
