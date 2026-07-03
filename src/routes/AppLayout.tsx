import { Link, Outlet, useLocation } from 'react-router-dom'
import { Button, Select } from 'antd'
import { Github, Home, RefreshCw, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useAppStore, { type Locale } from '@/store/useAppStore'

const navItems = [
  { path: '/', key: 'nav.home', icon: Home },
  { path: '/examples/request', key: 'nav.request', icon: RefreshCw },
  { path: '/examples/store', key: 'nav.store', icon: Settings },
]

const AppLayout = () => {
  const location = useLocation()
  const { t, i18n } = useTranslation()
  const locale = useAppStore((state) => state.locale)
  const setLocale = useAppStore((state) => state.setLocale)

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale)
    void i18n.changeLanguage(nextLocale)
  }

  return (
    <div className="app-shell bg-brand-bg text-brand-dark">
      <header className="border-b border-border-gray bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="text-lg font-semibold">
            {t('app.name')}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = location.pathname === item.path

                return (
                  <Link key={item.path} to={item.path}>
                    <Button type={active ? 'primary' : 'default'} icon={<Icon size={16} />}>
                      {t(item.key)}
                    </Button>
                  </Link>
                )
              })}
            </nav>
            <Select
              value={locale}
              onChange={handleLocaleChange}
              options={[
                { label: '简体中文', value: 'zh-CN' },
                { label: 'English', value: 'en-US' },
              ]}
              className="w-32"
            />
            <a href="https://vite.dev" target="_blank" rel="noreferrer">
              <Button icon={<Github size={16} />} />
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
