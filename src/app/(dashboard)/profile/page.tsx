"use client";

import { useState } from "react";
import {
  App,
  Avatar,
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Tabs,
  Tag,
  Upload,
  theme,
} from "antd";
import {
  CameraOutlined,
  IdcardOutlined,
  LockOutlined,
  MailOutlined,
  SaveOutlined,
  SafetyOutlined,
  UserOutlined,
} from "@ant-design/icons";
import type { UploadProps } from "antd";
import { pageContentConfig, uiConfig } from "@/config";
import { CommentTimeline, DetailHeader, RecordMetaPanel } from "@/components";
import {
  formatProfileCreatedDate,
  getFallbackProfileUser,
  isSupportedAvatarFile,
  saveProfileDetails,
  updateProfilePassword,
  uploadProfileAvatar,
} from "@/services";
import { useAuthStore } from "@/store";

const profileContent = pageContentConfig.profile;

export default function ProfilePage() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const { user, updateUser } = useAuthStore();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();

  const currentUser = user ?? getFallbackProfileUser();

  const handleProfileSave = async (values: {
    name: string;
    email: string;
    title: string;
  }) => {
    setProfileLoading(true);
    try {
      const profileUpdates = await saveProfileDetails(values);
      updateUser(profileUpdates);
      message.success(profileContent.messages.profileSaved);
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSave = async (values: {
    currentPassword: string;
    newPassword: string;
  }) => {
    setPasswordLoading(true);
    try {
      const result = await updateProfilePassword(values);
      passwordForm.resetFields();
      message.success(
        result.mocked
          ? profileContent.messages.passwordMocked
          : profileContent.messages.passwordUpdated,
      );
    } catch {
      message.error(profileContent.messages.passwordFailed);
    } finally {
      setPasswordLoading(false);
    }
  };

  const uploadProps: UploadProps = {
    showUploadList: false,
    beforeUpload: async (file) => {
      if (!isSupportedAvatarFile(file)) {
        message.error(profileContent.messages.avatarTypeError);
        return false;
      }

      try {
        const avatar = await uploadProfileAvatar(file as File);
        updateUser({ avatar });
        message.success(profileContent.messages.avatarUpdated);
      } catch {
        message.error(profileContent.messages.avatarTypeError);
      }

      return false;
    },
  };

  return (
    <div>
      <DetailHeader
        title={currentUser.name}
        subtitle={profileContent.subtitle}
        tags={[currentUser.role, currentUser.title]}
        meta={[
          {
            key: "user-id",
            label: profileContent.detailHeader.meta.id,
            value: currentUser.id,
          },
          {
            key: "email",
            label: profileContent.detailHeader.meta.email,
            value: currentUser.email,
          },
          {
            key: "created",
            label: profileContent.detailHeader.meta.created,
            value: formatProfileCreatedDate(currentUser.createdAt),
          },
        ]}
        extra={
          <Button type="primary" icon={<SaveOutlined />} onClick={() => profileForm.submit()}>
            {profileContent.actions.saveProfile}
          </Button>
        }
      />

      <Row gutter={[24, 24]} style={{ marginTop: uiConfig.spacing.pageSection }}>
        <Col xs={24} lg={8}>
          <Card
            style={{
              borderRadius: uiConfig.radius.card,
              textAlign: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                display: "inline-block",
                marginBottom: 16,
              }}
            >
              <Avatar
                size={104}
                src={currentUser.avatar || undefined}
                icon={<UserOutlined />}
                style={{ backgroundColor: token.colorPrimary }}
              />
              <Upload {...uploadProps}>
                <Button
                  type="primary"
                  shape="circle"
                  icon={<CameraOutlined />}
                  style={{
                    position: "absolute",
                    right: 0,
                    bottom: 0,
                  }}
                />
              </Upload>
            </div>

            <div style={{ fontSize: 22, fontWeight: 700, color: token.colorText }}>
              {currentUser.name}
            </div>
            <div style={{ color: token.colorTextSecondary, marginTop: 6 }}>
              {currentUser.title}
            </div>
            <Tag color="blue" style={{ marginTop: 14 }}>
              {currentUser.role}
            </Tag>
          </Card>

          <div style={{ marginTop: 24 }}>
            <RecordMetaPanel
              title={profileContent.recordMeta.title}
              tags={profileContent.recordMeta.tags}
              items={[
                {
                  key: "area",
                  label: profileContent.recordMeta.items[0]?.label,
                  value: profileContent.recordMeta.items[0]?.value,
                },
                {
                  key: "storage",
                  label: profileContent.recordMeta.items[1]?.label,
                  value: profileContent.recordMeta.items[1]?.value,
                },
                {
                  key: "auth-source",
                  label: profileContent.recordMeta.items[2]?.label,
                  value: profileContent.recordMeta.items[2]?.value,
                },
              ]}
            />
          </div>
        </Col>

        <Col xs={24} lg={16}>
          <Card style={{ borderRadius: uiConfig.radius.card }}>
            <Tabs
              items={[
                {
                  key: "profile",
                  label: profileContent.tabs.profile,
                  children: (
                    <Form
                      form={profileForm}
                      layout="vertical"
                      initialValues={{
                        name: currentUser.name,
                        email: currentUser.email,
                        title: currentUser.title,
                      }}
                      onFinish={handleProfileSave}
                      style={{
                        maxWidth: uiConfig.form.contentMaxWidth,
                        marginTop: uiConfig.spacing.section,
                      }}
                    >
                      <Form.Item
                        name="name"
                        label={profileContent.labels.displayName}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.displayName,
                          },
                        ]}
                      >
                        <Input prefix={<UserOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item
                        name="email"
                        label={profileContent.labels.emailField}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.email,
                          },
                          {
                            type: "email",
                            message: profileContent.placeholders.validEmail,
                          },
                        ]}
                      >
                        <Input prefix={<MailOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item
                        name="title"
                        label={profileContent.labels.jobTitle}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.jobTitle,
                          },
                        ]}
                      >
                        <Input prefix={<IdcardOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
                        <Button
                          type="primary"
                          htmlType="submit"
                          icon={<SaveOutlined />}
                          loading={profileLoading}
                          size="large"
                        >
                          {profileContent.actions.saveProfile}
                        </Button>
                      </Form.Item>
                    </Form>
                  ),
                },
                {
                  key: "security",
                  label: profileContent.tabs.security,
                  children: (
                    <Form
                      form={passwordForm}
                      layout="vertical"
                      onFinish={handlePasswordSave}
                      style={{
                        maxWidth: uiConfig.form.contentMaxWidth,
                        marginTop: uiConfig.spacing.section,
                      }}
                    >
                      <Form.Item
                        name="currentPassword"
                        label={profileContent.labels.currentPassword}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.currentPassword,
                          },
                        ]}
                      >
                        <Input.Password prefix={<LockOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item
                        name="newPassword"
                        label={profileContent.labels.newPassword}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.newPassword,
                          },
                          {
                            min: 6,
                            message: profileContent.placeholders.passwordLength,
                          },
                        ]}
                      >
                        <Input.Password prefix={<LockOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item
                        name="confirmPassword"
                        label={profileContent.labels.confirmPassword}
                        dependencies={["newPassword"]}
                        rules={[
                          {
                            required: true,
                            message: profileContent.placeholders.confirmPassword,
                          },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              if (!value || getFieldValue("newPassword") === value) {
                                return Promise.resolve();
                              }
                              return Promise.reject(
                                new Error(profileContent.placeholders.passwordMismatch),
                              );
                            },
                          }),
                        ]}
                      >
                        <Input.Password prefix={<SafetyOutlined />} size="large" />
                      </Form.Item>
                      <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
                        <Button
                          type="primary"
                          htmlType="submit"
                          icon={<SaveOutlined />}
                          loading={passwordLoading}
                          size="large"
                        >
                          {profileContent.actions.updatePassword}
                        </Button>
                      </Form.Item>
                    </Form>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: uiConfig.spacing.pageSection }}>
        <Col xs={24}>
          <CommentTimeline
            title={profileContent.comments.title}
            items={profileContent.comments.items.map((item, index) => ({
              key: `${item.author}-${index}`,
              author: item.author,
              role: item.role,
              content: item.content,
              time: item.time,
              accent: item.accent,
            }))}
          />
        </Col>
      </Row>
    </div>
  );
}
