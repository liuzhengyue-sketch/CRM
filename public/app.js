const opportunityStages = [
  "POC场景和范围确认",
  "POC汇报",
  "需求调研",
  "demo演示",
  "高层会议",
  "售前",
  "挂起",
  "早期引导",
  "中标，待签合同",
  "报价",
  "商务关系",
  "demo场景梳理和技术验证",
  "第一次拜访前的材料准备",
  "POC",
  "商务阶段",
  "需求阶段",
  "投标阶段"
];

const deliveryStages = ["UAT阶段", "运维阶段", "开发测试阶段", "验收阶段", "已上线", "暂停"];
const taskStatuses = ["未开始", "进行中", "已完成", "延期"];

const modules = {
  dashboard: {
    title: "首页",
    singular: "首页",
    api: false,
    statusField: "",
    statuses: ["全部"],
    fields: [],
    columns: []
  },
  staff: {
    title: "人员",
    singular: "人员",
    statusField: "status",
    statuses: ["在职", "停用"],
    fields: [
      ["name", "姓名", "text", true],
      ["role", "角色", "select", false, ["销售", "售前", "项目经理", "管理", "其他"]],
      ["team", "团队", "text"],
      ["phone", "电话", "text"],
      ["email", "邮箱", "email"],
      ["status", "状态", "select", false, ["在职", "停用"]],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["name", "姓名"],
      ["role", "角色"],
      ["team", "团队"],
      ["status", "状态"],
      ["phone", "电话"],
      ["email", "邮箱"]
    ]
  },
  leads: {
    title: "线索",
    singular: "线索",
    statusField: "status",
    statuses: ["新线索", "跟进中", "已转客户", "无效"],
    fields: [
      ["company", "公司", "text", true],
      ["contactName", "联系人", "text", true],
      ["phone", "电话", "text"],
      ["email", "邮箱", "email"],
      ["source", "来源", "select", false, ["官网咨询", "展会", "转介绍", "电话拜访", "其他"]],
      ["salesOwnerId", "销售人员", "staff"],
      ["presalesOwnerId", "售前人员", "staff"],
      ["projectManagerId", "项目经理", "staff"],
      ["owner", "负责人", "text"],
      ["value", "预计金额", "number"],
      ["status", "状态", "select", false, ["新线索", "跟进中", "已转客户", "无效"]],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["company", "公司"],
      ["contactName", "联系人"],
      ["status", "状态"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["value", "预计金额"],
      ["updatedAt", "更新时间"]
    ]
  },
  customers: {
    title: "客户",
    singular: "客户",
    statusField: "status",
    statuses: ["活跃", "暂停", "流失"],
    fields: [
      ["company", "客户名称", "text", true],
      ["name", "联系人", "text"],
      ["industry", "行业", "text"],
      ["phone", "电话", "text"],
      ["email", "邮箱", "email"],
      ["salesOwnerId", "销售人员", "staff"],
      ["presalesOwnerId", "售前人员", "staff"],
      ["projectManagerId", "项目经理", "staff"],
      ["owner", "负责人", "text"],
      ["status", "状态", "select", false, ["活跃", "暂停", "流失"]],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["company", "客户名称"],
      ["industry", "行业"],
      ["status", "状态"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["notes", "备注"],
      ["updatedAt", "更新时间"]
    ]
  },
  opportunities: {
    title: "商机",
    singular: "商机",
    statusField: "stage",
    statuses: opportunityStages,
    fields: [
      ["name", "商机名称", "text", true],
      ["customerId", "关联客户", "customer", true],
      ["opportunityType", "商机类型", "select", false, ["售前", "渠道", "培训", "POC"]],
      ["priority", "优先级", "select", false, ["高", "中", "低"]],
      ["salesOwnerId", "销售人员", "staff"],
      ["presalesOwnerId", "售前人员", "staff"],
      ["projectManagerId", "项目经理", "staff"],
      ["people", "人员", "text"],
      ["stage", "商机阶段", "select", false, opportunityStages],
      ["weeklyProgress", "每周进度", "textarea"],
      ["risk", "商机风险（如有）", "textarea"],
      ["amount", "金额", "number"],
      ["probability", "赢单概率", "number"],
      ["expectedCloseDate", "预计签约日", "date"],
      ["owner", "负责人", "text"],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["name", "商机名称"],
      ["customerId", "客户"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["priority", "优先级"],
      ["stage", "商机阶段"],
      ["weeklyProgress", "每周进度"],
      ["risk", "商机风险"]
    ]
  },
  projects: {
    title: "项目",
    singular: "项目",
    statusField: "stage",
    statuses: deliveryStages,
    fields: [
      ["name", "项目名称", "text", true],
      ["customerId", "关联客户", "customer", true],
      ["opportunityId", "关联商机", "opportunity"],
      ["projectType", "项目类型", "select", false, ["交付", "运维", "内部"]],
      ["priority", "优先级", "select", false, ["高", "中", "低"]],
      ["salesOwnerId", "销售人员", "staff"],
      ["presalesOwnerId", "售前人员", "staff"],
      ["projectManagerId", "项目经理", "staff"],
      ["people", "人员", "text"],
      ["stage", "项目阶段", "select", false, deliveryStages],
      ["weeklyProgress", "项目每周进度", "textarea"],
      ["risk", "项目风险（如有）", "textarea"],
      ["progress", "进度百分比", "number"],
      ["owner", "负责人", "text"],
      ["dueDate", "计划完成", "date"],
      ["budget", "预算", "number"],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["name", "项目名称"],
      ["customerId", "客户"],
      ["projectManagerId", "项目经理"],
      ["presalesOwnerId", "售前人员"],
      ["priority", "优先级"],
      ["stage", "项目阶段"],
      ["weeklyProgress", "项目每周进度"],
      ["risk", "项目风险"],
      ["progress", "进度"]
    ]
  },
  tasks: {
    title: "待办",
    singular: "待办",
    statusField: "status",
    statuses: taskStatuses,
    fields: [
      ["subject", "待办事项", "text", true],
      ["relatedType", "关联类型", "select", false, ["商机", "项目", "客户", "线索"]],
      ["relatedName", "关联对象", "text"],
      ["owner", "负责人", "text"],
      ["priority", "优先级", "select", false, ["高", "中", "低"]],
      ["status", "状态", "select", false, taskStatuses],
      ["dueDate", "截止日期", "date"],
      ["notes", "备注", "textarea"]
    ],
    columns: [
      ["subject", "待办事项"],
      ["relatedName", "关联对象"],
      ["dueDate", "截止日期"],
      ["priority", "优先级"],
      ["status", "状态"],
      ["owner", "负责人"]
    ]
  }
};

const state = {
  module: "dashboard",
  data: { leads: [], customers: [], opportunities: [], projects: [], tasks: [], staff: [] },
  query: "",
  status: "全部",
  editingId: null,
  detailId: null,
  panelMode: "form"
};

const el = {
  moduleNav: document.querySelector("#moduleNav"),
  moduleTitle: document.querySelector("#moduleTitle"),
  tableTitle: document.querySelector("#tableTitle"),
  recordCount: document.querySelector("#recordCount"),
  tableHead: document.querySelector("#tableHead"),
  tableBody: document.querySelector("#tableBody"),
  metrics: document.querySelector("#metrics"),
  globalSearch: document.querySelector("#globalSearch"),
  statusFilter: document.querySelector("#statusFilter"),
  newRecordBtn: document.querySelector("#newRecordBtn"),
  resetFormBtn: document.querySelector("#resetFormBtn"),
  formTitle: document.querySelector("#formTitle"),
  recordForm: document.querySelector("#recordForm"),
  toast: document.querySelector("#toast")
};

function api(path, options = {}) {
  return fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options
  }).then(async response => {
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || "请求失败");
    return body;
  });
}

async function loadAll() {
  const apiModules = Object.keys(modules).filter(key => modules[key].api !== false);
  const entries = await Promise.all(apiModules.map(async key => {
    try {
      return [key, await api(`/api/${key}`)];
    } catch (error) {
      console.warn(`${key} 加载失败`, error);
      return [key, state.data[key] || []];
    }
  }));
  state.data = { ...state.data, ...Object.fromEntries(entries) };
  render();
}

function money(value) {
  const number = Number(value || 0);
  return number.toLocaleString("zh-CN", { style: "currency", currency: "CNY", maximumFractionDigits: 0 });
}

function dateText(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("zh-CN");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function customerName(id) {
  if (!id) return "-";
  return state.data.customers.find(item => item.id === id)?.company || "-";
}

function opportunityName(id) {
  if (!id) return "-";
  const opportunity = state.data.opportunities.find(item => item.id === id);
  return opportunity ? opportunityDisplayName(opportunity) : "-";
}

function staffName(id) {
  if (!id) return "-";
  return state.data.staff.find(item => item.id === id)?.name || "-";
}

function opportunityDisplayName(item) {
  if (String(item.name || "").includes(" - ") && String(item.name || "").includes("¥")) return item.name;
  return `${customerName(item.customerId)} - ${item.name || "未命名商机"} - ${money(item.amount || 0)}`;
}

function classifyStatus(status) {
  if (["已转客户", "活跃", "赢单", "已完成", "已上线", "中标，待签合同"].includes(status)) return "success";
  if (["无效", "流失", "输单", "暂停", "挂起", "延期"].includes(status)) return "danger";
  if (["跟进中", "报价", "POC", "demo演示", "开发测试阶段", "UAT阶段", "运维阶段", "进行中", "高"].includes(status)) return "warning";
  return "";
}

function primaryText(item) {
  if (state.module === "leads") return item.company;
  if (state.module === "customers") return item.company;
  if (state.module === "staff") return item.name;
  if (state.module === "tasks") return item.subject;
  if (state.module === "opportunities") return opportunityDisplayName(item);
  return item.name;
}

function secondaryText(item) {
  if (state.module === "leads") return [item.contactName, item.phone].filter(Boolean).join(" / ");
  if (state.module === "customers") return [item.name, item.phone].filter(Boolean).join(" / ");
  if (state.module === "staff") return [item.role, item.team].filter(Boolean).join(" / ");
  if (state.module === "opportunities") return [customerName(item.customerId), item.opportunityType].filter(Boolean).join(" / ");
  if (state.module === "tasks") return [item.relatedName, item.owner].filter(Boolean).join(" / ");
  return [customerName(item.customerId), item.projectType].filter(Boolean).join(" / ");
}

function valueForCell(key, item) {
  if (["value", "amount", "budget"].includes(key)) return money(item[key]);
  if (["updatedAt", "createdAt", "expectedCloseDate", "dueDate"].includes(key)) return dateText(item[key]);
  if (key === "customerId") return customerName(item[key]);
  if (key === "opportunityId") return opportunityName(item[key]);
  if (["salesOwnerId", "presalesOwnerId", "projectManagerId"].includes(key)) return staffName(item[key]);
  if (key === "probability" || key === "progress") return `${Number(item[key] || 0)}%`;
  return item[key] || "-";
}

function currentRecord() {
  if (!state.detailId || !state.data[state.module]) return null;
  return state.data[state.module].find(item => item.id === state.detailId) || null;
}

function detailTitle(item) {
  if (!item) return "";
  if (state.module === "customers") return item.company || item.name;
  if (state.module === "opportunities") return opportunityDisplayName(item);
  if (state.module === "tasks") return item.subject;
  if (state.module === "leads") return item.company;
  return item.name;
}

function detailFieldsFor(moduleKey) {
  if (moduleKey === "customers") {
    return [
      ["company", "客户名称"],
      ["industry", "行业"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["projectManagerId", "项目经理"],
      ["owner", "负责人"],
      ["status", "状态"],
      ["name", "联系人"],
      ["phone", "电话"],
      ["email", "邮箱"],
      ["notes", "备注"]
    ];
  }
  if (moduleKey === "opportunities") {
    return [
      ["customerId", "客户"],
      ["opportunityType", "商机类型"],
      ["priority", "优先级"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["projectManagerId", "项目经理"],
      ["people", "人员"],
      ["stage", "商机阶段"],
      ["probability", "赢单概率"],
      ["expectedCloseDate", "预计签约日"],
      ["weeklyProgress", "每周进度"],
      ["risk", "商机风险"],
      ["notes", "备注"]
    ];
  }
  if (moduleKey === "projects") {
    return [
      ["customerId", "客户"],
      ["opportunityId", "关联商机"],
      ["projectType", "项目类型"],
      ["priority", "优先级"],
      ["salesOwnerId", "销售人员"],
      ["presalesOwnerId", "售前人员"],
      ["projectManagerId", "项目经理"],
      ["people", "人员"],
      ["stage", "项目阶段"],
      ["progress", "进度"],
      ["weeklyProgress", "项目每周进度"],
      ["risk", "项目风险"],
      ["notes", "备注"]
    ];
  }
  if (moduleKey === "tasks") {
    return [
      ["relatedType", "关联类型"],
      ["relatedName", "关联对象"],
      ["owner", "负责人"],
      ["priority", "优先级"],
      ["status", "状态"],
      ["dueDate", "截止日期"],
      ["notes", "备注"]
    ];
  }
  if (moduleKey === "staff") {
    return [
      ["name", "姓名"],
      ["role", "角色"],
      ["team", "团队"],
      ["phone", "电话"],
      ["email", "邮箱"],
      ["status", "状态"],
      ["notes", "备注"]
    ];
  }
  return modules[moduleKey].fields.map(([key, label]) => [key, label]);
}

function relatedRecordsFor(moduleKey, item) {
  if (!item) return [];
  if (moduleKey === "customers") {
    return [
      {
        title: "相关商机",
        module: "opportunities",
        records: state.data.opportunities.filter(record => record.customerId === item.id)
      },
      {
        title: "相关项目",
        module: "projects",
        records: state.data.projects.filter(record => record.customerId === item.id)
      },
      {
        title: "相关待办",
        module: "tasks",
        records: state.data.tasks.filter(record => (record.relatedName || "").includes(item.company))
      }
    ];
  }
  if (moduleKey === "opportunities") {
    return [
      {
        title: "客户",
        module: "customers",
        records: state.data.customers.filter(record => record.id === item.customerId)
      },
      {
        title: "相关项目",
        module: "projects",
        records: state.data.projects.filter(record => record.opportunityId === item.id)
      },
      {
        title: "相关待办",
        module: "tasks",
        records: state.data.tasks.filter(record => (record.relatedName || "").includes(item.name) || (record.relatedName || "").includes(customerName(item.customerId)))
      }
    ];
  }
  if (moduleKey === "projects") {
    return [
      {
        title: "客户",
        module: "customers",
        records: state.data.customers.filter(record => record.id === item.customerId)
      },
      {
        title: "关联商机",
        module: "opportunities",
        records: state.data.opportunities.filter(record => record.id === item.opportunityId)
      },
      {
        title: "相关待办",
        module: "tasks",
        records: state.data.tasks.filter(record => (record.relatedName || "").includes(item.name) || (record.relatedName || "").includes(customerName(item.customerId)))
      }
    ];
  }
  return [];
}

function relatedRecordName(moduleKey, item) {
  if (moduleKey === "customers") return item.company || item.name;
  if (moduleKey === "tasks") return item.subject;
  return item.name || item.subject || item.company;
}

function activeRecords() {
  if (state.module === "dashboard") return [];
  const config = modules[state.module];
  return state.data[state.module].filter(item => {
    const text = Object.values(item).join(" ").toLowerCase();
    const matchesQuery = !state.query || text.includes(state.query.toLowerCase());
    const statusValue = item[config.statusField];
    const matchesStatus = state.status === "全部" || statusValue === state.status;
    return matchesQuery && matchesStatus;
  });
}

function renderNav() {
  el.moduleNav.innerHTML = Object.entries(modules).map(([key, config]) => `
    <button class="nav-button ${state.module === key ? "active" : ""}" type="button" data-module="${key}">
      ${config.title}
      <span>${key === "dashboard" ? "总览" : state.data[key].length}</span>
    </button>
  `).join("");
}

function renderStatusFilter() {
  const config = modules[state.module];
  el.statusFilter.disabled = state.module === "dashboard";
  const statuses = config.statuses.includes("全部") ? config.statuses : ["全部", ...config.statuses];
  el.statusFilter.innerHTML = statuses.map(status => `
    <option value="${escapeHtml(status)}" ${state.status === status ? "selected" : ""}>${escapeHtml(status)}</option>
  `).join("");
}

function renderMetrics(records) {
  const collection = state.data[state.module];
  const config = modules[state.module];
  const riskCount = ["opportunities", "projects"].includes(state.module)
    ? collection.filter(item => item.risk && item.risk !== "/" && item.risk !== "-").length
    : null;
  const firstStage = config.statuses[0];
  const firstStageCount = collection.filter(item => item[config.statusField] === firstStage).length;
  const amount = collection.reduce((sum, item) => sum + Number(item.amount || item.value || item.budget || 0), 0);

  const cards = [
    { label: "总记录", value: collection.length },
    { label: "当前筛选", value: records.length },
    { label: riskCount === null ? "金额合计" : "有风险记录", value: riskCount === null ? money(amount) : riskCount },
    { label: firstStage || "状态", value: firstStageCount }
  ];

  el.metrics.innerHTML = cards.map(card => `
    <div class="metric">
      <span>${escapeHtml(card.label)}</span>
      <strong>${escapeHtml(card.value)}</strong>
    </div>
  `).join("");
}

function renderTable(records) {
  const config = modules[state.module];
  const columns = config.columns;
  el.tableHead.innerHTML = `<tr>${columns.map(([, label]) => `<th>${escapeHtml(label)}</th>`).join("")}<th>操作</th></tr>`;
  el.recordCount.textContent = `${records.length} 条`;

  if (!records.length) {
    el.tableBody.innerHTML = `<tr><td class="empty" colspan="${columns.length + 1}">暂无记录</td></tr>`;
    return;
  }

  const rows = [];
  let lastGroup = "";
  for (const item of records) {
    const group = state.module === "opportunities" ? customerName(item.customerId) : state.module === "projects" ? item.projectType : "";
    if (group && group !== lastGroup) {
      lastGroup = group;
      rows.push(`<tr class="group-row"><td colspan="${columns.length + 1}">${state.module === "opportunities" ? "客户" : "项目类型"}：${escapeHtml(group)}</td></tr>`);
    }

    const cells = columns.map(([key], index) => {
      if (index === 0) {
        return `<td><button class="record-link" type="button" data-action="view" data-id="${item.id}">${escapeHtml(primaryText(item))}</button><small class="record-subtitle">${escapeHtml(secondaryText(item))}</small></td>`;
      }
      if (key === config.statusField || key === "priority") {
        const status = item[key] || "-";
        return `<td><span class="status-pill ${classifyStatus(status)}">${escapeHtml(status)}</span></td>`;
      }
      const textClass = ["weeklyProgress", "risk", "notes"].includes(key) ? "long-cell" : "";
      return `<td class="${textClass}">${escapeHtml(valueForCell(key, item))}</td>`;
    }).join("");

    const convert = state.module === "leads" && item.status !== "已转客户"
      ? `<button type="button" data-action="convert" data-id="${item.id}">转客户</button>`
      : "";

    rows.push(`
      <tr>
        ${cells}
        <td>
          <div class="row-actions">
            ${convert}
            <button type="button" data-action="view" data-id="${item.id}">查看</button>
            <button type="button" data-action="edit" data-id="${item.id}">编辑</button>
            <button type="button" data-action="delete" data-id="${item.id}">删除</button>
          </div>
        </td>
      </tr>
    `);
  }

  el.tableBody.innerHTML = rows.join("");
}

function fieldOptions(type, options = [], value = "", fieldName = "") {
  if (type === "customer") {
    const customerOptions = state.data.customers.map(item => `<option value="${item.id}" ${value === item.id ? "selected" : ""}>${escapeHtml(item.company || item.name)}</option>`).join("");
    return `<option value="">不关联</option>${customerOptions}`;
  }
  if (type === "opportunity") {
    const opportunityOptions = state.data.opportunities.map(item => `<option value="${item.id}" ${value === item.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("");
    return `<option value="">不关联</option>${opportunityOptions}`;
  }
  if (type === "staff") {
    const roleFilter = fieldName === "salesOwnerId"
      ? "销售"
      : fieldName === "presalesOwnerId"
        ? "售前"
        : "";
    const staffOptions = state.data.staff
      .filter(item => item.status !== "停用")
      .filter(item => !roleFilter || item.role === roleFilter)
      .map(item => `<option value="${item.id}" ${value === item.id ? "selected" : ""}>${escapeHtml(item.name)}（${escapeHtml(item.role || "人员")}）</option>`)
      .join("");
    return `<option value="">未分配</option>${staffOptions}`;
  }
  return options.map(option => `<option value="${escapeHtml(option)}" ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("");
}

function renderDetail() {
  const item = currentRecord();
  const config = modules[state.module];
  if (!item) {
    state.panelMode = "form";
    renderForm();
    return;
  }

  const fields = detailFieldsFor(state.module);
  const details = fields.map(([key, label]) => {
    const value = valueForCell(key, item);
    const statusClass = key === config.statusField || key === "status" || key === "priority" ? classifyStatus(value) : "";
    const content = statusClass
      ? `<span class="status-pill ${statusClass}">${escapeHtml(value)}</span>`
      : `<span>${escapeHtml(value)}</span>`;
    return `
      <div class="detail-field">
        <label>${escapeHtml(label)}</label>
        ${content}
      </div>
    `;
  }).join("");

  const relatedSections = relatedRecordsFor(state.module, item).map(section => {
    const rows = section.records.length
      ? section.records.map(record => `
          <button class="related-link" type="button" data-action="open-related" data-module="${section.module}" data-id="${record.id}">
            <strong>${escapeHtml(relatedRecordName(section.module, record))}</strong>
            <span>${escapeHtml(record.stage || record.status || record.owner || "")}</span>
          </button>
        `).join("")
      : `<div class="empty compact">暂无关联记录</div>`;
    return `
      <section class="related-section">
        <h3>${escapeHtml(section.title)}</h3>
        <div class="related-list">${rows}</div>
      </section>
    `;
  }).join("");

  el.formTitle.textContent = `${config.singular}详情`;
  el.recordForm.innerHTML = `
    <div class="detail-view">
      <div class="detail-title">
        <p class="eyebrow">${escapeHtml(config.title)}</p>
        <h3>${escapeHtml(detailTitle(item))}</h3>
      </div>
      <div class="detail-actions">
        <button class="primary" type="button" data-action="detail-edit" data-id="${item.id}">编辑</button>
        <button class="ghost" type="button" data-action="detail-close">返回新增</button>
      </div>
      <div class="detail-grid">${details}</div>
      ${relatedSections}
    </div>
  `;
}

function renderForm() {
  const config = modules[state.module];
  const item = state.data[state.module].find(record => record.id === state.editingId) || {};
  el.formTitle.textContent = state.editingId ? `编辑${config.singular}` : `新增${config.singular}`;

  const fields = config.fields.map(([key, label, type, required, options]) => {
    const value = item[key] ?? "";
    const requiredAttr = required ? "required" : "";
    if (type === "textarea") {
      return `<div class="field"><label for="${key}">${escapeHtml(label)}</label><textarea id="${key}" name="${key}" ${requiredAttr}>${escapeHtml(value)}</textarea></div>`;
    }
    if (type === "select" || type === "customer" || type === "opportunity" || type === "staff") {
      return `
        <div class="field">
          <label for="${key}">${escapeHtml(label)}</label>
          <select id="${key}" name="${key}" ${requiredAttr}>
            ${fieldOptions(type, options, value, key)}
          </select>
        </div>
      `;
    }
    return `<div class="field"><label for="${key}">${escapeHtml(label)}</label><input id="${key}" name="${key}" type="${type}" value="${escapeHtml(value)}" ${requiredAttr}></div>`;
  }).join("");

  el.recordForm.innerHTML = `
    ${fields}
    <div class="form-actions">
      <button class="primary" type="submit">${state.editingId ? "保存修改" : "新增记录"}</button>
      <button class="ghost" type="button" data-action="cancel">取消</button>
    </div>
  `;
}

function isOpenTask(task) {
  return task.status !== "已完成";
}

function daysUntil(dateTextValue) {
  if (!dateTextValue) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateTextValue);
  if (Number.isNaN(date.getTime())) return null;
  date.setHours(0, 0, 0, 0);
  return Math.round((date - today) / 86400000);
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "未填写";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function splitPeople(value) {
  return String(value || "")
    .split(/[、,，/]+/)
    .map(name => name.trim())
    .filter(name => name && !name.startsWith("+"));
}

function presalesPeopleReport() {
  const counts = {};
  for (const opportunity of state.data.opportunities) {
    for (const person of splitPeople(opportunity.people)) {
      counts[person] = (counts[person] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));
}

function salesOwnerReport() {
  const rows = {};
  for (const opportunity of state.data.opportunities) {
    const owner = staffName(opportunity.salesOwnerId) !== "-" ? staffName(opportunity.salesOwnerId) : opportunity.owner || "未分配";
    if (!rows[owner]) rows[owner] = { name: owner, count: 0, amount: 0 };
    rows[owner].count += 1;
    rows[owner].amount += Number(opportunity.amount || 0);
  }
  return Object.values(rows)
    .sort((a, b) => b.amount - a.amount || b.count - a.count)
    .slice(0, 10);
}

function assignedSalesOwnerReport() {
  const rows = {};
  let unassigned = { name: "未分配销售", count: 0, amount: 0 };
  for (const opportunity of state.data.opportunities) {
    if (!opportunity.salesOwnerId) {
      unassigned.count += 1;
      unassigned.amount += Number(opportunity.amount || 0);
      continue;
    }
    const owner = staffName(opportunity.salesOwnerId);
    if (!rows[owner]) rows[owner] = { name: owner, count: 0, amount: 0 };
    rows[owner].count += 1;
    rows[owner].amount += Number(opportunity.amount || 0);
  }
  const report = Object.values(rows).sort((a, b) => b.amount - a.amount || b.count - a.count);
  if (unassigned.count) report.push(unassigned);
  return report;
}

function renderDashboard() {
  const openTasks = state.data.tasks.filter(isOpenTask);
  const overdueTasks = openTasks.filter(task => {
    const days = daysUntil(task.dueDate);
    return days !== null && days < 0;
  });
  const riskOpportunities = state.data.opportunities.filter(item => item.risk && item.risk !== "/" && item.risk !== "-");
  const riskProjects = state.data.projects.filter(item => item.risk && item.risk !== "/" && item.risk !== "-");
  const averageProgress = state.data.projects.length
    ? Math.round(state.data.projects.reduce((sum, item) => sum + Number(item.progress || 0), 0) / state.data.projects.length)
    : 0;

  el.moduleTitle.textContent = "首页";
  el.tableTitle.textContent = "业务总览";
  el.newRecordBtn.textContent = "新增待办";
  renderNav();
  renderStatusFilter();

  const cards = [
    { label: "客户", value: state.data.customers.length },
    { label: "商机", value: state.data.opportunities.length },
    { label: "交付项目", value: state.data.projects.length },
    { label: "未完成待办", value: openTasks.length }
  ];
  el.metrics.innerHTML = cards.map(card => `
    <div class="metric">
      <span>${escapeHtml(card.label)}</span>
      <strong>${escapeHtml(card.value)}</strong>
    </div>
  `).join("");

  const stageCounts = countBy(state.data.opportunities, "stage");
  const topStages = Object.entries(stageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([stage, count]) => `${stage}：${count}`)
    .join("；");

  const dueSoon = openTasks
    .map(task => ({ ...task, days: daysUntil(task.dueDate) }))
    .filter(task => task.days !== null)
    .sort((a, b) => a.days - b.days)
    .slice(0, 5);
  const peopleReport = presalesPeopleReport();
  const maxPeopleCount = Math.max(...peopleReport.map(item => item.count), 1);
  const ownerReport = assignedSalesOwnerReport();
  const maxOwnerCount = Math.max(...ownerReport.map(item => item.count), 1);

  el.tableHead.innerHTML = "<tr><th>类别</th><th>当前状态</th><th>建议动作</th></tr>";
  el.tableBody.innerHTML = `
    <tr>
      <td><strong>商机 Pipeline</strong></td>
      <td class="long-cell">${escapeHtml(topStages || "暂无商机")}</td>
      <td class="long-cell">优先推进有明确下一步、且风险为空的 POC/报价阶段商机。</td>
    </tr>
    <tr>
      <td><strong>风险记录</strong></td>
      <td class="long-cell">商机 ${riskOpportunities.length} 条，交付项目 ${riskProjects.length} 条</td>
      <td class="long-cell">风险不为空的记录需要补一个负责人和下一步待办。</td>
    </tr>
    <tr>
      <td><strong>待办跟进</strong></td>
      <td class="long-cell">未完成 ${openTasks.length} 条，其中逾期 ${overdueTasks.length} 条</td>
      <td class="long-cell">每天先处理逾期待办，再处理高优先级待办。</td>
    </tr>
    <tr>
      <td><strong>交付项目</strong></td>
      <td class="long-cell">平均进度 ${averageProgress}%</td>
      <td class="long-cell">进度低于 60% 且风险不为空的项目需要单独复盘。</td>
    </tr>
  `;

  el.formTitle.textContent = "近期待办";
  el.recordForm.innerHTML = dueSoon.length
    ? `<div class="report-block">
        <h3>售前人员当前跟进商机</h3>
        <div class="bar-chart">
          ${peopleReport.map(item => `
            <div class="bar-row">
              <span>${escapeHtml(item.name)}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((item.count / maxPeopleCount) * 100)}%"></div></div>
              <strong>${item.count}</strong>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="report-block">
        <h3>按销售人员分析商机（仅已分配）</h3>
        <div class="bar-chart">
          ${ownerReport.map(item => `
            <div class="bar-row wide">
              <span>${escapeHtml(item.name)}</span>
              <div class="bar-track"><div class="bar-fill sales" style="width:${Math.round((item.count / maxOwnerCount) * 100)}%"></div></div>
              <strong>${item.count} / ${money(item.amount)}</strong>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="report-block">
        <h3>近期待办</h3>
        <div class="dashboard-list">${dueSoon.map(task => `
        <div class="dashboard-item">
          <strong>${escapeHtml(task.subject)}</strong>
          <span>${escapeHtml(task.relatedName || task.relatedType)} · ${escapeHtml(task.owner)} · ${dateText(task.dueDate)}</span>
        </div>
      `).join("")}</div>
      </div>`
    : `<div class="report-block">
        <h3>售前人员当前跟进商机</h3>
        <div class="bar-chart">
          ${peopleReport.map(item => `
            <div class="bar-row">
              <span>${escapeHtml(item.name)}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((item.count / maxPeopleCount) * 100)}%"></div></div>
              <strong>${item.count}</strong>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="report-block">
        <h3>按销售人员分析商机（仅已分配）</h3>
        <div class="bar-chart">
          ${ownerReport.map(item => `
            <div class="bar-row wide">
              <span>${escapeHtml(item.name)}</span>
              <div class="bar-track"><div class="bar-fill sales" style="width:${Math.round((item.count / maxOwnerCount) * 100)}%"></div></div>
              <strong>${item.count} / ${money(item.amount)}</strong>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="empty">暂无带日期的待办</div>`;
}

function render() {
  if (state.module === "dashboard") {
    renderDashboard();
    return;
  }

  const config = modules[state.module];
  const records = activeRecords();
  el.moduleTitle.textContent = config.title;
  el.tableTitle.textContent = `${config.title}列表`;
  el.newRecordBtn.textContent = `新增${config.singular}`;
  renderNav();
  renderStatusFilter();
  renderMetrics(records);
  renderTable(records);
  if (state.panelMode === "detail" && state.detailId) {
    renderDetail();
  } else {
    renderForm();
  }
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => el.toast.classList.remove("show"), 2200);
}

function resetForm() {
  state.editingId = null;
  state.detailId = null;
  state.panelMode = "form";
  renderForm();
}

function collectForm() {
  const formData = new FormData(el.recordForm);
  const payload = {};
  for (const [key, value] of formData.entries()) payload[key] = value;
  for (const [key, , type] of modules[state.module].fields) {
    if (type === "number") payload[key] = Number(payload[key] || 0);
  }
  return payload;
}

async function saveRecord(event) {
  event.preventDefault();
  const payload = collectForm();
  if (state.editingId) {
    await api(`/api/${state.module}/${state.editingId}`, { method: "PUT", body: JSON.stringify(payload) });
    showToast("已保存修改");
  } else {
    await api(`/api/${state.module}`, { method: "POST", body: JSON.stringify(payload) });
    showToast("已新增记录");
  }
  state.editingId = null;
  state.detailId = null;
  state.panelMode = "form";
  await loadAll();
}

async function handleTableAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "view") {
    state.detailId = id;
    state.editingId = null;
    state.panelMode = "detail";
    render();
    document.querySelector(".editor-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (action === "edit") {
    state.editingId = id;
    state.detailId = null;
    state.panelMode = "form";
    renderForm();
    document.querySelector(".editor-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (action === "convert") {
    await api(`/api/leads/${id}/convert`, { method: "POST" });
    showToast("线索已转为客户");
    await loadAll();
    return;
  }

  if (action === "delete") {
    const item = state.data[state.module].find(record => record.id === id);
    if (!window.confirm(`确认删除“${primaryText(item)}”？`)) return;
    await api(`/api/${state.module}/${id}`, { method: "DELETE" });
    showToast("已删除记录");
    state.editingId = state.editingId === id ? null : state.editingId;
    state.detailId = state.detailId === id ? null : state.detailId;
    state.panelMode = state.detailId ? state.panelMode : "form";
    await loadAll();
  }
}

el.moduleNav.addEventListener("click", event => {
  const button = event.target.closest("button[data-module]");
  if (!button) return;
  state.module = button.dataset.module;
  state.status = "全部";
  state.editingId = null;
  state.detailId = null;
  state.panelMode = "form";
  render();
});

el.globalSearch.addEventListener("input", event => {
  state.query = event.target.value;
  render();
});

el.statusFilter.addEventListener("change", event => {
  state.status = event.target.value;
  render();
});

el.newRecordBtn.addEventListener("click", () => {
  if (state.module === "dashboard") {
    state.module = "tasks";
    state.status = "全部";
    state.editingId = null;
    state.detailId = null;
    state.panelMode = "form";
    render();
    document.querySelector(".editor-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  resetForm();
  document.querySelector(".editor-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

el.resetFormBtn.addEventListener("click", resetForm);
el.recordForm.addEventListener("submit", saveRecord);
el.recordForm.addEventListener("click", event => {
  if (event.target.matches("[data-action='cancel']")) resetForm();
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  if (action === "detail-edit") {
    state.editingId = actionButton.dataset.id;
    state.detailId = null;
    state.panelMode = "form";
    renderForm();
  }
  if (action === "detail-close") {
    resetForm();
  }
  if (action === "open-related") {
    state.module = actionButton.dataset.module;
    state.status = "全部";
    state.editingId = null;
    state.detailId = actionButton.dataset.id;
    state.panelMode = "detail";
    render();
  }
});
el.tableBody.addEventListener("click", handleTableAction);

loadAll().catch(error => {
  console.error(error);
  showToast(error.message || "加载失败");
});
