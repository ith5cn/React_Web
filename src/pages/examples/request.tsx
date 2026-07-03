import { useState } from 'react'
import { Alert, Button, Card, Descriptions, Typography } from 'antd'
import { RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getHealthInfo, type HealthInfo } from '@/api/example'

const RequestExamplePage = () => {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<HealthInfo | null>(null)
  const [error, setError] = useState('')

  const loadHealthInfo = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await getHealthInfo()
      setData(res.data)
    } catch (requestError) {
      setData(null)
      setError(requestError instanceof Error ? requestError.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <div className="space-y-5">
        <div>
          <Typography.Title level={2}>{t('example.request.title')}</Typography.Title>
          <Typography.Paragraph className="!text-brand-muted">
            {t('example.request.description')}
          </Typography.Paragraph>
        </div>

        <Button type="primary" loading={loading} icon={<RefreshCw size={16} />} onClick={loadHealthInfo}>
          GET /api/health
        </Button>

        {error ? (
          <Alert
            type="warning"
            showIcon
            message="No backend response yet"
            description="This is expected in a fresh template. Point VITE_APP_BASE_API to your backend and implement /health, or replace src/api/example.ts with your own API module."
          />
        ) : null}

        {data ? (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="Name">{data.name}</Descriptions.Item>
            <Descriptions.Item label="Status">{data.status}</Descriptions.Item>
            <Descriptions.Item label="Timestamp">{data.timestamp}</Descriptions.Item>
          </Descriptions>
        ) : null}
      </div>
    </Card>
  )
}

export default RequestExamplePage
