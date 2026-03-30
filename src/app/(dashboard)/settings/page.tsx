"use client";

import { useEffect, useState } from "react";
import {
  App,
  Button,
  Card,
  Col,
  Form,
  Row,
  Select,
  Space,
  Switch,
} from "antd";
import {
  BgColorsOutlined,
  LayoutOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { useTheme } from "@/app/providers";
import { pageContentConfig, uiConfig } from "@/config";
import { PageHeader } from "@/components";
import {
  resetWorkspacePreferences,
  saveWorkspacePreferences,
} from "@/services";
import { useSettingsStore } from "@/store";
import type { TemplateSettings, ThemeMode } from "@/types";

const settingsContent = pageContentConfig.settings;

export default function SettingsPage() {
  const { message } = App.useApp();
  const { themeMode, setThemeMode } = useTheme();
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [draftThemeMode, setDraftThemeMode] = useState<ThemeMode>(themeMode);
  const [draftSettings, setDraftSettings] = useState<TemplateSettings>(settings);

  useEffect(() => {
    setDraftThemeMode(themeMode);
    setDraftSettings(settings);
  }, [settings, themeMode]);

  const updateDraftSettings = (updates: Partial<TemplateSettings>) => {
    setDraftSettings((current) => ({
      ...current,
      ...updates,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = await saveWorkspacePreferences({
        settings: draftSettings,
        themeMode: draftThemeMode,
      });

      updateSettings(payload.settings);
      setThemeMode(payload.themeMode);
      message.success(settingsContent.messages.saved);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      const payload = await resetWorkspacePreferences();

      setDraftSettings(payload.settings);
      setDraftThemeMode(payload.themeMode);
      resetSettings();
      updateSettings(payload.settings);
      setThemeMode(payload.themeMode);
      message.success(settingsContent.messages.reset);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title={settingsContent.title}
        subtitle={settingsContent.subtitle}
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            title={settingsContent.sections.appearance}
            extra={<BgColorsOutlined />}
            style={{ borderRadius: uiConfig.radius.card }}
          >
            <Form layout="vertical">
              <Form.Item label={settingsContent.labels.themeMode}>
                <Select
                  value={draftThemeMode}
                  onChange={(value) => setDraftThemeMode(value)}
                  options={[...settingsContent.options.themeMode]}
                />
              </Form.Item>

              <Form.Item label={settingsContent.labels.language}>
                <Select
                  value={draftSettings.language}
                  onChange={(value) => updateDraftSettings({ language: value })}
                  options={[...settingsContent.options.language]}
                />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title={settingsContent.sections.layout}
            extra={<LayoutOutlined />}
            style={{ borderRadius: uiConfig.radius.card }}
          >
            <Form layout="vertical">
              <Form.Item label={settingsContent.labels.density}>
                <Select
                  value={draftSettings.contentDensity}
                  onChange={(value) => updateDraftSettings({ contentDensity: value })}
                  options={[...settingsContent.options.density]}
                />
              </Form.Item>

              <Form.Item label={settingsContent.labels.breadcrumb}>
                <Switch
                  checked={draftSettings.showBreadcrumb}
                  onChange={(value) => updateDraftSettings({ showBreadcrumb: value })}
                />
              </Form.Item>

              <Form.Item label={settingsContent.labels.footer}>
                <Switch
                  checked={draftSettings.showFooter}
                  onChange={(value) => updateDraftSettings({ showFooter: value })}
                />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            title={settingsContent.sections.experience}
            extra={<ThunderboltOutlined />}
            style={{ borderRadius: uiConfig.radius.card }}
          >
            <Form layout="vertical">
              <Form.Item label={settingsContent.labels.animations}>
                <Switch
                  checked={draftSettings.animationsEnabled}
                  onChange={(value) => updateDraftSettings({ animationsEnabled: value })}
                />
              </Form.Item>
            </Form>

            <Space style={{ marginTop: 16 }}>
              <Button type="primary" onClick={handleSave} loading={saving}>
                {settingsContent.actions.saveChanges}
              </Button>
              <Button onClick={() => void handleReset()} loading={resetting}>
                {settingsContent.actions.resetDefaults}
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
