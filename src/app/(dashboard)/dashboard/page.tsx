"use client";

import {
  ApiOutlined,
  BgColorsOutlined,
  CheckCircleOutlined,
  ContainerOutlined,
  DeploymentUnitOutlined,
  FileTextOutlined,
  NotificationOutlined,
  RocketOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { App, Button, Card, Col, Row, theme } from "antd";
import { pageContentConfig, uiConfig } from "@/config";
import {
  AuditLogCard,
  InfoCard,
  MetricCard,
  PageHeader,
  ProgressListCard,
  QuickActionsCard,
  TimelineCard,
} from "@/components";

const dashboardContent = pageContentConfig.dashboard;

const metricIconMap = {
  tasks: <ContainerOutlined />,
  progress: <RocketOutlined />,
  team: <TeamOutlined />,
  automation: <ThunderboltOutlined />,
};

const quickActionIconMap = {
  brand: <BgColorsOutlined />,
  routes: <DeploymentUnitOutlined />,
  pages: <FileTextOutlined />,
  api: <ApiOutlined />,
};

export default function DashboardPage() {
  const { message } = App.useApp();
  const { token } = theme.useToken();

  return (
    <div>
      <PageHeader
        title={dashboardContent.title}
        subtitle={dashboardContent.subtitle}
      />

      <Row gutter={[16, 16]}>
        {dashboardContent.metricCards.map((card) => (
          <Col key={card.title} xs={24} sm={12} xl={6}>
            <MetricCard {...card} icon={metricIconMap[card.icon]} />
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 8 }}>
        <Col xs={24} lg={16}>
          <Card
            title={dashboardContent.checklist.title}
            extra={
              <Button
                type="primary"
                onClick={() =>
                  message.info(dashboardContent.checklist.actionMessage)
                }
              >
                {dashboardContent.checklist.actionLabel}
              </Button>
            }
            style={{ borderRadius: uiConfig.radius.card }}
          >
            <div>
              {dashboardContent.checklist.items.map((item, index) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    gap: uiConfig.spacing.compact,
                    alignItems: "flex-start",
                    padding: `${uiConfig.spacing.section}px 0`,
                    borderBottom:
                      index === dashboardContent.checklist.items.length - 1
                        ? "none"
                        : `1px solid ${token.colorBorderSecondary}`,
                  }}
                >
                  <CheckCircleOutlined
                    style={{
                      color: uiConfig.color.primary,
                      marginTop: uiConfig.spacing.tight / 2,
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 600 }}>Step {index + 1}</div>
                    <div style={{ color: token.colorTextSecondary }}>{item}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <InfoCard
            title={dashboardContent.notes.title}
            icon={<NotificationOutlined />}
            color={uiConfig.color.warning}
            items={dashboardContent.notes.items}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 8 }}>
        <Col xs={24}>
          <QuickActionsCard
            title={dashboardContent.quickActions.title}
            subtitle={dashboardContent.quickActions.subtitle}
            items={dashboardContent.quickActions.items.map((item) => ({
              ...item,
              icon: quickActionIconMap[item.key],
              color:
                item.key === "brand"
                  ? uiConfig.color.warning
                  : item.key === "routes"
                    ? uiConfig.color.info
                    : item.key === "pages"
                      ? uiConfig.color.accent
                      : uiConfig.color.primary,
              actionType: item.key === "api" ? "primary" : "default",
              onAction: () => message.info(item.message),
            }))}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 8 }}>
        <Col xs={24} lg={14}>
          <TimelineCard
            title={dashboardContent.activity.title}
            items={dashboardContent.activity.items.map((item) => ({
              key: item.title,
              title: item.title,
              description: item.description,
              tag: item.tag,
              time: item.time,
              color: item.color,
            }))}
          />
        </Col>

        <Col xs={24} lg={10}>
          <AuditLogCard
            title={dashboardContent.auditLog.title}
            items={dashboardContent.auditLog.items.map((item, index) => ({
              key: `${item.actor}-${index}`,
              actor: item.actor,
              action: item.action,
              target: item.target,
              time: item.time,
              type: item.type,
            }))}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 8 }}>
        <Col xs={24}>
          <ProgressListCard
            title={dashboardContent.rollout.title}
            items={dashboardContent.rollout.items.map((item) => ({
              key: item.label,
              label: item.label,
              value: item.value,
            }))}
          />
        </Col>
      </Row>
    </div>
  );
}
