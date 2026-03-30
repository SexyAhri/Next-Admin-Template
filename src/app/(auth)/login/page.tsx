"use client";

import { useEffect, useState } from "react";
import {
  App,
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  Space,
  Tag,
  Typography,
  theme,
} from "antd";
import {
  AppstoreOutlined,
  CheckCircleOutlined,
  LockOutlined,
  RocketOutlined,
  SkinOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { siteConfig, uiConfig } from "@/config";
import { authenticateUser, listDemoAccounts } from "@/services";
import { useAuthStore } from "@/store";

const demoAccounts = listDemoAccounts();

export default function LoginPage() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const router = useRouter();
  const { hasHydrated, login, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hasHydrated && isAuthenticated) {
      router.replace(siteConfig.defaultRoute);
    }
  }, [hasHydrated, isAuthenticated, router]);

  const handleSubmit = async (values: {
    username: string;
    password: string;
  }) => {
    setLoading(true);

    try {
      const authenticatedUser = await authenticateUser(
        values.username,
        values.password,
      );

      if (!authenticatedUser) {
        message.error(siteConfig.auth.messages.invalidCredentials);
        return;
      }

      login(authenticatedUser);
      message.success(siteConfig.auth.messages.welcomeBack);
      router.replace(siteConfig.defaultRoute);
    } catch {
      message.error(siteConfig.auth.messages.requestFailed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-shell" style={{ background: token.colorBgLayout }}>
      <section className="login-hero">
          <div>
            <Space size={14} align="center">
              <div
                className="animate-float"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: uiConfig.radius.card,
                  background: `linear-gradient(135deg, ${uiConfig.color.primary} 0%, ${uiConfig.color.primaryHero} 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: uiConfig.shadow.hero,
                }}
              >
                <AppstoreOutlined style={{ fontSize: 22 }} />
            </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{siteConfig.name}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.62)" }}>
                  {siteConfig.auth.hero.eyebrow}
                </div>
              </div>
            </Space>

            <div
              style={{
                marginTop: 72,
                maxWidth: uiConfig.layout.authHeroMaxWidth,
              }}
            >
              <Typography.Title
                level={1}
                style={{
                  color: "#fff",
                  marginBottom: 16,
                  fontSize: 46,
                  lineHeight: 1.15,
                }}
              >
                {siteConfig.auth.hero.headline}
              </Typography.Title>
              <Typography.Paragraph
                style={{
                  color: "rgba(255,255,255,0.72)",
                  fontSize: 16,
                  lineHeight: 1.8,
                  marginBottom: 32,
                }}
              >
                {siteConfig.auth.hero.description}
              </Typography.Paragraph>

              <Space wrap size={[12, 12]}>
                {siteConfig.auth.featureTags.map((tag, index) => (
                  <Tag
                    key={tag}
                    color={index === 0 ? "blue" : index === 1 ? "cyan" : "geekblue"}
                    variant="filled"
                    style={{ padding: "6px 10px" }}
                  >
                    {tag}
                  </Tag>
                ))}
              </Space>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 16,
            }}
          >
            {siteConfig.auth.featureCards.map((item, index) => (
              <Card
                key={item.title}
                bordered={false}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  boxShadow: "none",
                }}
                styles={{ body: { padding: 18 } }}
              >
                <div style={{ color: "#fff", fontSize: 18, marginBottom: 12 }}>
                  {index === 0 ? (
                    <RocketOutlined />
                  ) : index === 1 ? (
                    <SkinOutlined />
                  ) : (
                    <CheckCircleOutlined />
                  )}
                </div>
                <div style={{ color: "#fff", fontWeight: 600, marginBottom: 8 }}>
                  {item.title}
                </div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}>
                  {item.description}
                </div>
              </Card>
            ))}
          </div>
      </section>

      <section className="login-panel" style={{ background: token.colorBgContainer }}>
        <Card
          bordered={false}
          style={{ width: "100%", maxWidth: 420 }}
          styles={{ body: { padding: 0 } }}
        >
          <Typography.Title level={2} style={{ marginBottom: 8 }}>
            {siteConfig.auth.signInTitle}
          </Typography.Title>
          <Typography.Paragraph
            className="login-mobile-copy"
            style={{ color: token.colorTextSecondary, marginBottom: 12 }}
          >
            {siteConfig.auth.mobileIntro}
          </Typography.Paragraph>
          <Typography.Paragraph
            style={{ color: token.colorTextSecondary, marginBottom: 32 }}
          >
            {siteConfig.auth.helperText}
          </Typography.Paragraph>

          <Form
            layout="vertical"
            onFinish={handleSubmit}
            initialValues={{ remember: true }}
          >
            <Form.Item
              label={siteConfig.auth.form.usernameLabel}
              name="username"
              rules={[
                {
                  required: true,
                  message: siteConfig.auth.form.usernameRequired,
                },
              ]}
            >
              <Input
                prefix={<UserOutlined style={{ color: token.colorTextTertiary }} />}
                placeholder={siteConfig.auth.form.usernamePlaceholder}
                size="large"
              />
            </Form.Item>

            <Form.Item
              label={siteConfig.auth.form.passwordLabel}
              name="password"
              rules={[
                {
                  required: true,
                  message: siteConfig.auth.form.passwordRequired,
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: token.colorTextTertiary }} />}
                placeholder={siteConfig.auth.form.passwordPlaceholder}
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>{siteConfig.auth.form.rememberLabel}</Checkbox>
                </Form.Item>
                <a style={{ color: token.colorPrimary }}>
                  {siteConfig.auth.form.forgotPasswordLabel}
                </a>
              </div>
            </Form.Item>

            <Form.Item style={{ marginBottom: 20 }}>
              <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                {loading
                  ? siteConfig.auth.form.submittingText
                  : siteConfig.auth.form.submitText}
              </Button>
            </Form.Item>
          </Form>

          <Card
            size="small"
            style={{
              background: token.colorFillQuaternary,
              borderRadius: uiConfig.radius.card,
            }}
            styles={{ body: { padding: 16 } }}
          >
            <div
              style={{
                fontWeight: 600,
                color: token.colorText,
                marginBottom: 8,
              }}
            >
              {siteConfig.auth.form.demoAccountsTitle}
            </div>
            <div
              style={{
                display: "grid",
                gap: 8,
                fontFamily: "monospace",
                fontSize: 13,
                color: token.colorTextSecondary,
              }}
            >
              {demoAccounts.map((account) => (
                <div key={account.username}>
                  {account.username} / {account.password}
                </div>
              ))}
            </div>
          </Card>
        </Card>
      </section>
    </div>
  );
}
