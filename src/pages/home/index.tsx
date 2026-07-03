import { Button, Card, Typography } from 'antd'
import { ArrowRight, Blocks, Database, Languages, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const features = [
  { title: 'Vite + React 19', description: 'Fast local development with TypeScript strict mode.', icon: Blocks },
  { title: 'Axios Request Layer', description: 'A small wrapper for consistent API responses and errors.', icon: Database },
  { title: 'Zustand Store', description: 'Persisted app preferences with a focused example store.', icon: Palette },
  { title: 'i18n Ready', description: 'Chinese and English resources wired through react-i18next.', icon: Languages },
]

const HomePage = () => {
  const { t } = useTranslation()

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-border-gray bg-white px-6 py-10 shadow-sm md:px-10">
        <div className="max-w-3xl space-y-5">
          <Typography.Title level={1} className="!mb-0">
            {t('home.title')}
          </Typography.Title>
          <Typography.Paragraph className="!mb-0 !text-base !text-brand-muted">
            {t('home.subtitle')}
          </Typography.Paragraph>
          <div className="flex flex-wrap gap-3">
            <Link to="/examples/store">
              <Button type="primary" size="large" icon={<ArrowRight size={16} />}>
                {t('home.primaryAction')}
              </Button>
            </Link>
            <Link to="/examples/request">
              <Button size="large">{t('home.secondaryAction')}</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <Card key={feature.title} className="h-full" styles={{ body: { height: '100%' } }}>
              <div className="flex h-full gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>
                <div>
                  <Typography.Title level={4} className="!mb-2">
                    {feature.title}
                  </Typography.Title>
                  <Typography.Paragraph className="!mb-0 !text-brand-muted">
                    {feature.description}
                  </Typography.Paragraph>
                </div>
              </div>
            </Card>
          )
        })}
      </section>
    </div>
  )
}

export default HomePage
