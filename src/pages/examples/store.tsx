import { Button, Card, ColorPicker, Radio, Space, Statistic, Typography, type RadioChangeEvent } from 'antd'
import type { Color } from 'antd/es/color-picker'
import { RotateCcw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useAppStore, { type Locale } from '@/store/useAppStore'

const StoreExamplePage = () => {
  const { t, i18n } = useTranslation()
  const primaryColor = useAppStore((state) => state.primaryColor)
  const locale = useAppStore((state) => state.locale)
  const counter = useAppStore((state) => state.counter)
  const setPrimaryColor = useAppStore((state) => state.setPrimaryColor)
  const setLocale = useAppStore((state) => state.setLocale)
  const increaseCounter = useAppStore((state) => state.increaseCounter)
  const resetCounter = useAppStore((state) => state.resetCounter)

  const handleColorChange = (color: Color) => {
    setPrimaryColor(color.toHexString())
  }

  const handleLocaleChange = (event: RadioChangeEvent) => {
    const nextLocale = event.target.value as Locale
    setLocale(nextLocale)
    void i18n.changeLanguage(nextLocale)
  }

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <Typography.Title level={2}>{t('example.store.title')}</Typography.Title>
          <Typography.Paragraph className="!text-brand-muted">
            {t('example.store.description')}
          </Typography.Paragraph>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card size="small" title="Theme">
            <Space>
              <ColorPicker value={primaryColor} onChange={handleColorChange} />
              <span>{primaryColor}</span>
            </Space>
          </Card>

          <Card size="small" title="Locale">
            <Radio.Group value={locale} onChange={handleLocaleChange}>
              <Radio.Button value="zh-CN">中文</Radio.Button>
              <Radio.Button value="en-US">English</Radio.Button>
            </Radio.Group>
          </Card>

          <Card size="small" title="Counter">
            <Space align="center">
              <Statistic value={counter} />
              <Button type="primary" onClick={increaseCounter}>
                +1
              </Button>
              <Button icon={<RotateCcw size={16} />} onClick={resetCounter} />
            </Space>
          </Card>
        </div>
      </div>
    </Card>
  )
}

export default StoreExamplePage

