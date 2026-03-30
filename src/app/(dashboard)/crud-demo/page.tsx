"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
  StopOutlined,
} from "@ant-design/icons";
import {
  App,
  Button,
  Form,
  Input,
  Segmented,
  Select,
  Space,
  Switch,
  Typography,
} from "antd";
import type { TableProps } from "antd";
import { isRemoteApiEnabled, pageContentConfig, uiConfig } from "@/config";
import {
  ActionButtons,
  CrudPage,
  EmptySearchResultCard,
  FilterSummaryBar,
  FormDrawer,
  InputItem,
  SearchToolbar,
  SelectionSummaryBar,
  SelectItem,
  StatusTag,
  SwitchItem,
  type ViewState,
} from "@/components";
import {
  createCrudDemoMemberRecord,
  deleteCrudDemoMemberRecord,
  filterCrudDemoMembers,
  fetchCrudDemoMembers,
  getCrudDemoCreateDefaults,
  getCrudDemoRoleOptions,
  getCrudDemoStatusLabel,
  getCrudDemoStatusOptions,
  removeCrudDemoMember,
  toCrudDemoFormValues,
  updateCrudDemoMemberRecord,
} from "@/services";
import type {
  CrudDemoMemberFormValues,
  CrudDemoMemberRecord,
  CrudDemoSearchValues,
} from "@/types";

type PreviewState = ViewState;

const crudContent = pageContentConfig.crudDemo;
const statusOptions = getCrudDemoStatusOptions();
const roleOptions = getCrudDemoRoleOptions();
const previewOptions = [
  { label: crudContent.states.ready.label, value: "ready" },
  { label: crudContent.states.loading.label, value: "loading" },
  { label: crudContent.states.empty.label, value: "empty" },
  { label: crudContent.states.error.label, value: "error" },
] satisfies Array<{ label: string; value: PreviewState }>;

export default function CrudDemoPage() {
  const { message, modal } = App.useApp();
  const [searchForm] = Form.useForm<CrudDemoSearchValues>();
  const [drawerForm] = Form.useForm<CrudDemoMemberFormValues>();
  const [records, setRecords] = useState<CrudDemoMemberRecord[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [filters, setFilters] = useState<CrudDemoSearchValues>({});
  const [previewState, setPreviewState] = useState<PreviewState>("ready");
  const [dataState, setDataState] = useState<ViewState>("loading");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CrudDemoMemberRecord | null>(
    null,
  );
  const dataSourceLabel = isRemoteApiEnabled()
    ? crudContent.toolbar.remoteLabel
    : crudContent.toolbar.localOnlyLabel;

  const filteredRecords = filterCrudDemoMembers(records, filters);
  const filterSummaryItems = [
    filters.keyword
      ? {
          key: "keyword",
          label: crudContent.search.keywordLabel,
          value: filters.keyword,
          onRemove: () => {
            searchForm.setFieldValue("keyword", undefined);
            void handleSearch({
              ...filters,
              keyword: undefined,
            });
          },
        }
      : null,
    filters.status
      ? {
          key: "status",
          label: crudContent.search.statusLabel,
          value: getCrudDemoStatusLabel(filters.status),
          onRemove: () => {
            searchForm.setFieldValue("status", undefined);
            void handleSearch({
              ...filters,
              status: undefined,
            });
          },
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));
  const effectiveState = previewState === "ready" ? dataState : previewState;
  const stateConfig =
    effectiveState === "ready" ? null : crudContent.states[effectiveState];

  function syncSelectedRows(nextRecords: CrudDemoMemberRecord[]) {
    setSelectedRowKeys((current) =>
      current.filter((key) => nextRecords.some((record) => record.id === key)),
    );
  }

  async function handleSearch(nextFilters?: CrudDemoSearchValues) {
    const values = nextFilters ?? searchForm.getFieldsValue();
    const resolvedFilters = {
      keyword: values.keyword?.trim(),
      status: values.status,
    };

    setFilters(resolvedFilters);
    setPreviewState("ready");
    await refreshMembers(resolvedFilters, false);
  }

  function handleReset() {
    searchForm.resetFields();
    void handleSearch({});
  }

  function handleBulkEnabled(enabled: boolean) {
    const nextRecords = records.map((record) =>
      selectedRowKeys.includes(record.id) ? { ...record, enabled } : record,
    );
    setRecords(nextRecords);
    message.success(
      enabled ? crudContent.messages.bulkEnabled : crudContent.messages.bulkDisabled,
    );
  }

  function handleExportSelected() {
    message.info(`${crudContent.messages.exported}: ${selectedRowKeys.join(", ")}`);
  }

  const columns: TableProps<CrudDemoMemberRecord>["columns"] = [
    {
      title: crudContent.columns.name,
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Typography.Text strong>{record.name}</Typography.Text>
          <Typography.Text type="secondary">{record.email}</Typography.Text>
        </Space>
      ),
    },
    {
      title: crudContent.columns.role,
      dataIndex: "role",
      key: "role",
    },
    {
      title: crudContent.columns.team,
      dataIndex: "team",
      key: "team",
    },
    {
      title: crudContent.columns.status,
      dataIndex: "status",
      key: "status",
      render: (value) => (
        <StatusTag value={value} label={getCrudDemoStatusLabel(value)} />
      ),
    },
    {
      title: crudContent.columns.lastActive,
      dataIndex: "lastActive",
      key: "lastActive",
    },
    {
      title: crudContent.columns.enabled,
      dataIndex: "enabled",
      key: "enabled",
      align: "center",
      render: (value: boolean) => <Switch checked={value} size="small" disabled />,
    },
    {
      title: crudContent.columns.actions,
      key: "actions",
      fixed: "right",
      render: (_, record) => (
        <ActionButtons
          actions={[
            {
              key: `edit-${record.id}`,
              label: crudContent.actions.edit,
              icon: <EditOutlined />,
              onClick: () => handleEdit(record),
            },
            {
              key: `remove-${record.id}`,
              label: crudContent.actions.remove,
              icon: <DeleteOutlined />,
              danger: true,
              onClick: () => handleRemove(record),
            },
          ]}
        />
      ),
    },
  ];

  function openCreateDrawer() {
    setEditingRecord(null);
    drawerForm.setFieldsValue(getCrudDemoCreateDefaults());
    setDrawerOpen(true);
  }

  function handleEdit(record: CrudDemoMemberRecord) {
    setEditingRecord(record);
    drawerForm.setFieldsValue(toCrudDemoFormValues(record));
    setDrawerOpen(true);
  }

  function handleCloseDrawer() {
    setDrawerOpen(false);
    setEditingRecord(null);
    drawerForm.resetFields();
  }

  function handleRemove(record: CrudDemoMemberRecord) {
    modal.confirm({
      title: `${crudContent.actions.remove}: ${record.name}`,
      content: crudContent.messages.removeDescription,
      okText: crudContent.actions.remove,
      okButtonProps: { danger: true },
      cancelText: crudContent.actions.cancel,
      onOk: async () => {
        try {
          await deleteCrudDemoMemberRecord(record.id);
          const nextRecords = removeCrudDemoMember(records, record.id);
          setRecords(nextRecords);
          syncSelectedRows(nextRecords);
          setDataState(
            filterCrudDemoMembers(nextRecords, filters).length ? "ready" : "empty",
          );
          message.success(crudContent.messages.removed);
        } catch {
          setDataState("error");
          message.error(crudContent.messages.requestFailed);
        }
      },
    });
  }

  const refreshMembers = useCallback(async (
    nextFilters: CrudDemoSearchValues,
    showMessage = true,
  ) => {
    setRefreshing(true);
    setDataState("loading");

    try {
      const nextRecords = await fetchCrudDemoMembers(nextFilters);
      setRecords(nextRecords);
      syncSelectedRows(nextRecords);
      setDataState(
        filterCrudDemoMembers(nextRecords, nextFilters).length ? "ready" : "empty",
      );

      if (showMessage) {
        message.success(crudContent.messages.refreshed);
      }
    } catch {
      setDataState("error");
      message.error(crudContent.messages.requestFailed);
    } finally {
      setRefreshing(false);
    }
  }, [message]);

  useEffect(() => {
    void refreshMembers({}, false);
  }, [refreshMembers]);

  async function handleSubmit() {
    const values = await drawerForm.validateFields();
    setSubmitting(true);

    try {
      if (editingRecord) {
        const updatedRecord = await updateCrudDemoMemberRecord(
          records,
          editingRecord.id,
          values,
          crudContent.messages.lastActiveUpdated,
        );

        if (updatedRecord) {
          const nextRecords = records.map((record) =>
            record.id === editingRecord.id ? updatedRecord : record,
          );
          setRecords(nextRecords);
          setDataState(
            filterCrudDemoMembers(nextRecords, filters).length ? "ready" : "empty",
          );
        }
      } else {
        const createdRecord = await createCrudDemoMemberRecord(
          records,
          values,
          crudContent.messages.lastActiveCreated,
        );
        const nextRecords = [createdRecord, ...records];
        setRecords(nextRecords);
        setDataState(
          filterCrudDemoMembers(nextRecords, filters).length ? "ready" : "empty",
        );
      }

      message.success(
        editingRecord ? crudContent.messages.updated : crudContent.messages.created,
      );
      handleCloseDrawer();
      setPreviewState("ready");
    } catch {
      setDataState("error");
      message.error(crudContent.messages.requestFailed);
    } finally {
      setSubmitting(false);
    }
  }

  const stateAction =
    previewState === "error" ? (
      <Button type="primary" onClick={() => setPreviewState("ready")}>
        {crudContent.states.retryText}
      </Button>
    ) : previewState === "empty" ? (
      <Button type="primary" icon={<PlusOutlined />} onClick={openCreateDrawer}>
        {crudContent.createButtonText}
      </Button>
    ) : null;

  return (
    <CrudPage<CrudDemoMemberRecord>
      title={crudContent.title}
      subtitle={crudContent.subtitle}
      extra={
        <Typography.Text type="secondary">
          {dataSourceLabel}
        </Typography.Text>
      }
      createButtonText={crudContent.createButtonText}
      onCreate={openCreateDrawer}
      state={effectiveState}
      stateTitle={stateConfig?.title}
      stateDescription={stateConfig?.description}
      stateAction={stateAction}
      search={
        <div style={{ display: "grid", gap: uiConfig.spacing.section }}>
          <SearchToolbar
            form={searchForm}
            onSearch={() => void handleSearch()}
            onReset={handleReset}
            searchText={crudContent.search.searchText}
            resetText={crudContent.search.resetText}
            extra={
              <Typography.Text type="secondary">
                {records.length} {crudContent.toolbar.recordCountSuffix}
              </Typography.Text>
            }
          >
            <Form.Item
              name="keyword"
              label={crudContent.search.keywordLabel}
              style={{ minWidth: uiConfig.form.searchFieldWidth.wide }}
            >
              <Input placeholder={crudContent.search.keywordPlaceholder} allowClear />
            </Form.Item>
            <Form.Item
              name="status"
              label={crudContent.search.statusLabel}
              style={{ minWidth: uiConfig.form.searchFieldWidth.default }}
            >
              <Select
                allowClear
                options={statusOptions}
                placeholder={crudContent.search.statusPlaceholder}
              />
            </Form.Item>
          </SearchToolbar>

          <FilterSummaryBar
            title={crudContent.filterSummary.title}
            items={filterSummaryItems}
            onClearAll={handleReset}
            clearText={crudContent.filterSummary.clearText}
          />
        </div>
      }
      toolbar={
        <div style={{ display: "grid", gap: uiConfig.spacing.section }}>
          <SelectionSummaryBar
            selectedCount={selectedRowKeys.length}
            title={crudContent.selection.title}
            itemLabelSingular={crudContent.selection.singular}
            itemLabelPlural={crudContent.selection.plural}
            clearText={crudContent.selection.clearText}
            onClear={() => setSelectedRowKeys([])}
            actions={[
              {
                key: "enable-selected",
                label: crudContent.selection.enableText,
                icon: <CheckOutlined />,
                onClick: () => handleBulkEnabled(true),
              },
              {
                key: "disable-selected",
                label: crudContent.selection.disableText,
                icon: <StopOutlined />,
                onClick: () => handleBulkEnabled(false),
              },
              {
                key: "export-selected",
                label: crudContent.selection.exportText,
                icon: <DownloadOutlined />,
                onClick: handleExportSelected,
              },
            ]}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: uiConfig.spacing.section,
              flexWrap: "wrap",
            }}
          >
            <Space wrap>
              <Typography.Text type="secondary">
                {crudContent.toolbar.viewLabel}
              </Typography.Text>
              <Segmented
                options={previewOptions}
                value={previewState}
                onChange={(value) => setPreviewState(value as PreviewState)}
              />
            </Space>

            <Space wrap>
              <Typography.Text type="secondary">
                {filteredRecords.length} {crudContent.toolbar.recordCountSuffix}
              </Typography.Text>
              <Button
                icon={<ReloadOutlined />}
                onClick={() => void refreshMembers(filters)}
                loading={refreshing}
              >
                {crudContent.toolbar.refreshText}
              </Button>
            </Space>
          </div>
        </div>
      }
      tableProps={{
        columns,
        dataSource: filteredRecords,
        rowSelection: {
          selectedRowKeys,
          onChange: (nextSelectedRowKeys) =>
            setSelectedRowKeys(nextSelectedRowKeys as string[]),
        },
        locale: {
          emptyText:
            records.length > 0 && filterSummaryItems.length > 0 ? (
              <EmptySearchResultCard
                title={crudContent.filterSummary.emptyTitle}
                description={crudContent.filterSummary.emptyDescription}
                actionText={crudContent.filterSummary.clearText}
                onAction={handleReset}
              />
            ) : undefined,
        },
        pagination: {
          pageSize: 6,
        },
      }}
      formDrawer={
        <FormDrawer
          open={drawerOpen}
          title={
            editingRecord
              ? crudContent.drawer.editTitle
              : crudContent.drawer.createTitle
          }
          onClose={handleCloseDrawer}
          onSubmit={() => void handleSubmit()}
          loading={submitting}
          submitText={
            editingRecord
              ? crudContent.drawer.submitEdit
              : crudContent.drawer.submitCreate
          }
          cancelText={crudContent.actions.cancel}
        >
          <Form
            form={drawerForm}
            layout="vertical"
            initialValues={getCrudDemoCreateDefaults()}
          >
            <InputItem
              name="name"
              label={crudContent.drawer.fields.name}
              rules={[
                {
                  required: true,
                  message: crudContent.drawer.placeholders.name,
                },
              ]}
              inputProps={{
                placeholder: crudContent.drawer.placeholders.name,
              }}
            />
            <InputItem
              name="email"
              label={crudContent.drawer.fields.email}
              rules={[
                {
                  required: true,
                  message: crudContent.drawer.placeholders.email,
                },
                {
                  type: "email",
                  message: crudContent.drawer.placeholders.validEmail,
                },
              ]}
              inputProps={{
                placeholder: crudContent.drawer.placeholders.email,
              }}
            />
            <SelectItem
              name="role"
              label={crudContent.drawer.fields.role}
              rules={[
                {
                  required: true,
                  message: crudContent.drawer.placeholders.role,
                },
              ]}
              selectProps={{
                options: roleOptions,
                placeholder: crudContent.drawer.placeholders.role,
              }}
            />
            <InputItem
              name="team"
              label={crudContent.drawer.fields.team}
              rules={[
                {
                  required: true,
                  message: crudContent.drawer.placeholders.team,
                },
              ]}
              inputProps={{
                placeholder: crudContent.drawer.placeholders.team,
              }}
            />
            <SelectItem
              name="status"
              label={crudContent.drawer.fields.status}
              rules={[
                {
                  required: true,
                  message: crudContent.drawer.placeholders.status,
                },
              ]}
              selectProps={{
                options: statusOptions,
                placeholder: crudContent.drawer.placeholders.status,
              }}
            />
            <SwitchItem
              name="enabled"
              label={crudContent.drawer.fields.enabled}
            />
          </Form>
        </FormDrawer>
      }
    />
  );
}
