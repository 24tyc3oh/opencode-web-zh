/**
 * OpenCode Status 页面预翻译层
 *
 * 输入：状态页生成的英文文本或属性值。
 * 输出：中文；不认识时返回 null，交回主引擎查词库/规则。
 *
 * 为什么需要这一层：
 * - Status 页的日期、时间区间、时长、速度和状态组合是运行时拼出来的，
 *   无法为每一种组合写死词条。
 * - 这里只处理状态页固定格式，不碰模型名、模型 ID、URL、代码。
 *
 * 状态：2.4.0 已接入构建（pages.json: status.pre），由 test-status.js 校验。
 * 接入后的加载顺序：local.js -> status.js -> main.user.js。
 * 仅在 opencode.ai/status 下注册；其他页面不会增加任何匹配开销。
 */
(function () {
  "use strict";

  var HOST = typeof location !== "undefined" ? location.hostname : "";
  var PATH = typeof location !== "undefined" ? location.pathname : "";
  var ON_STATUS = !HOST || (/(^|\.)opencode\.ai$/.test(HOST) && /^\/status(?:\/|$)/.test(PATH));
  if (!ON_STATUS) return;

  // 基础表：月份、星期、状态词、服务名、事件词、标题模板、进行中状态。
  // 表里查不到就返回 null，交回主引擎，不要在这里猜。
  var MONTHS = {
    Jan: "1 月", Feb: "2 月", Mar: "3 月", Apr: "4 月", May: "5 月", Jun: "6 月",
    Jul: "7 月", Aug: "8 月", Sep: "9 月", Oct: "10 月", Nov: "11 月", Dec: "12 月"
  };
  var WEEKDAYS = {
    Sun: "周日", Mon: "周一", Tue: "周二", Wed: "周三", Thu: "周四", Fri: "周五", Sat: "周六"
  };
  var STATUS = {
    Operational: "运行正常",
    Degraded: "性能下降",
    Outage: "服务中断",
    "No data": "暂无数据",
    "No data yet": "暂无数据"
  };
  var SERVICES = {
    "Console API": "控制台 API",
    "Request logs": "请求日志",
    "Inference API": "推理 API",
    "Go": "Go",
    "Pay-as-you-go": "按量付费",
    "Free inference": "免费推理"
  };
  var INCIDENTS = {
    "Upstream provider issues": "上游提供商问题",
    "Slow responses": "响应缓慢",
    "Service unavailable": "服务不可用",
    "Intermittent availability": "间歇性可用",
    "Most requests failing": "大多数请求失败",
    "Elevated error rates": "错误率升高"
  };
  var HEADLINES = {
    "Status unavailable": "状态不可用",
    "Checking service status": "正在检查服务状态",
    "Status updates delayed": "状态更新延迟",
    "Service disruption": "服务中断",
    "Degraded performance": "性能下降",
    "Status partially unavailable": "部分状态不可用",
    "No known issues": "未发现已知问题",
    "All systems operational": "所有系统运行正常"
  };
  var ONGOING = {
    Ongoing: "进行中",
    Resolved: "已解决",
    Monitoring: "监控中",
    Recovered: "已恢复",
    Scheduled: "已计划"
  };
  // 整句/段落级映射：按 DOM 文本节点粒度匹配，避免把页面长句拆给词库。
  var SENTENCES = {
    "Yes.": "可以。",
    "returns current status, incidents, and the last week’s history in three-hour periods as JSON. No authentication is required.":
      "返回当前状态、事件，以及最近一周按三小时分段的历史记录，格式为 JSON。无需身份验证。",
    "Live updates need JavaScript.": "实时更新需要 JavaScript。",
    "Responses are taking longer than usual to start.": "响应开始所需时间比平时更长。",
    "Read the status API": "改为读取状态 API",
    "instead.": "。",
    ". All rights reserved": "。保留所有权利",
    "Live status for OpenCode Console and hosted inference, checked every minute.":
      "OpenCode 控制台与托管推理的实时状态，每分钟检查一次。"
  };
  // 表键按同一规则归一（弯引号/空白），避免源码换行导致整句查不中。
  var SENTENCES_NORM = {};
  for (var sk in SENTENCES) {
    if (Object.prototype.hasOwnProperty.call(SENTENCES, sk)) SENTENCES_NORM[normalizeKey(sk)] = SENTENCES[sk];
  }

  // 认领但保持原文：这些片段必须整体交给页面层，不能被全局词库拆译
  // （例如 GET /api/status 里的 GET 会被 Console 词库译成“开通”）。
  var CLAIMS = { "GET /api/status": true };

  var PARAGRAPHS = {
    "Every minute we check that Console and the inference gateway respond, and look at the outcome of requests over the previous five minutes. For hosted models, that includes streams that fail partway through and responses that are slow to start, even when the request connected successfully. Requests we turn away because of an account’s balance, budget, or usage limits don’t count as failures. Each plan’s status follows its six most-used models over the past week, not counting the free models Go offers; open a plan to see them.":
      "每分钟我们会检查控制台与推理网关的响应，并查看过去五分钟内请求的结果。对于托管模型，这包括中途失败的流式响应，以及开始明显缓慢的响应，即使请求已成功建立连接。因账户余额、预算或用量限制而被我们拒绝的请求不计入失败。每个方案的状态依据过去一周内它最常用的六个模型，不包含 Go 提供的免费模型；打开方案即可查看。",
    "Degraded means a noticeable share of requests are failing, or responses are starting much more slowly than usual for that model. Outage means most requests are failing, or the service isn’t responding at all. A change is confirmed on consecutive checks, so a single failed check appears as degraded. After a service recovers, its incident stays open for a short while in case the problem comes back. Each bar covers three hours and shows the worst status we observed in that time, not an uptime percentage.":
      "性能下降表示有相当比例的请求失败，或该模型的响应开始速度明显慢于平时。服务中断表示大多数请求失败，或服务完全没有响应。状态变化需要连续多次检查确认，因此单次检查失败会显示为性能下降。服务恢复后，其事件仍会保持打开一小段时间，以防问题再次出现。每根状态条覆盖三小时，显示该时段内观测到的最差状态，而不是可用率百分比。",
    "Medians over the last five minutes, so half of responses were faster. The first number is the time to the first token, from when a request reaches us; the second is tokens per second while a response streams. A plan’s numbers cover the models it follows; open it to see each model’s. They appear once enough responses were measured. The rate includes reasoning tokens, so it reads higher for models that reason before they start streaming.":
      "过去五分钟的中位数，即有一半响应更快。第一个数字是首个 Token 的时间，从请求到达我们开始计算；第二个数字是响应流式传输过程中每秒的 Token 数。方案的数字覆盖它所跟踪的模型；打开方案即可查看每个模型的数字。只有在测量到足够多的响应后才会显示。该速率包含推理 Token，因此对于先推理再开始流式输出的模型会显得更高。",
    "By their impact on you. When a model provider has problems, the plans it affects show it here, marked as an upstream provider issue so you can tell it apart from a problem with OpenCode itself. When enough recent requests show it, we name the affected models among those each plan follows, without naming our upstream suppliers.":
      "按对你造成的影响划分。当某个模型提供商出现问题时，受影响的方案会在此处显示，并标记为上游提供商问题，以便与 OpenCode 自身的问题区分开。当近期足够多的请求体现出问题时，我们会在各方案跟踪的模型中列出受影响的模型，但不会点出我们的上游供应商。"
  };
  var PARAGRAPHS_NORM = {};
  for (var pk in PARAGRAPHS) {
    if (Object.prototype.hasOwnProperty.call(PARAGRAPHS, pk)) PARAGRAPHS_NORM[normalizeKey(pk)] = PARAGRAPHS[pk];
  }

  function monthDay(month, day) {
    return MONTHS[month] + " " + Number(day) + " 日";
  }

  function translateDuration(text) {
    var m = /^(\d+) min$/.exec(text);
    if (m) return m[1] + " 分钟";
    m = /^(\d+) hr(?: (\d+) min)?$/.exec(text);
    if (m) return m[1] + " 小时" + (m[2] ? " " + m[2] + " 分钟" : "");
    m = /^(\d+) d(?: (\d+) hr)?$/.exec(text);
    if (m) return m[1] + " 天" + (m[2] ? " " + m[2] + " 小时" : "");
    return null;
  }

  // 文本节点常带换行（HTML 源码里 p 内的软换行）和弯引号，查表前统一归一。
  // 归一：页面文本节点可能带换行、双空格、弯引号（’），查表前统一成单空格直引号，
  // 否则整句表永远命不中（FAQ 第 5 段曾因此被拆成“不能为空”）。
  function normalizeKey(text) {
    return text
      .replace(/[\s\u00a0]+/g, " ")
      .replace(/[\u2018\u2019]/g, "'")
      .trim();
  }

  function normalizeParagraph(text) {
    return normalizeKey(text);
  }

  function translateParagraph(text) {
    if (text.length < 120) return null;
    return PARAGRAPHS_NORM[normalizeParagraph(text)] || null;
  }

  function translateSentence(text) {
    var key = normalizeKey(text);
    if (CLAIMS[key]) return text;
    return SENTENCES_NORM[key] || null;
  }

  /** “Degraded · Ongoing” 这类“状态 · 进行阶段”的合并标签。 */
  function translateStatusLine(text) {
    var m = /^(Operational|Degraded|Outage|No data|No data yet) · ([A-Za-z]+)$/.exec(text);
    if (!m || !ONGOING[m[2]]) return null;
    return (STATUS[m[1]] || m[1]) + " · " + ONGOING[m[2]];
  }

  /** 服务条 aria-label：“Console API, status over the last 7 days”。 */
  function translateServiceStrip(text) {
    var m = /^(.+), status over the last 7 days$/.exec(text);
    if (!m) return null;
    var names = translateServiceList(m[1]);
    return names ? names + "，最近 7 天的状态" : null;
  }

  /** 方案条 aria-label：“Go models”。 */
  function translatePlanModels(text) {
    var m = /^(Go|Pay-as-you-go|Free inference) models$/.exec(text);
    return m ? SERVICES[m[1]] + " 模型" : null;
  }

  /** 事件/方案行：“Pay-as-you-go · Nov 21, 07:27–08:47 UTC”。 */
  function translatePlanEvent(text) {
    var idx = text.indexOf(" · ");
    if (idx < 0) return null;
    var left = text.slice(0, idx);
    var right = text.slice(idx + 3);
    if (!/ UTC$/.test(right)) return null;
    var names = translateServiceList(left);
    if (!names) return null;
    var when = translateDate(right);
    return when ? names + " · " + when : null;
  }

  /** 只处理 Status 页出现的日期/时间格式，返回 null 表示不是这里负责。 */
  // 日期：Today → 今天；Sun, Nov 21 → 11 月 21 日（周日）；带时间区间与跨天时保留起止。
  // 事件列表里的“当天”只给时刻（03:01 UTC），单独一个分支处理。
  function translateDate(text) {
    // 当天事件省略日期，只给“03:01 UTC”。
    var m = /^(\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return m[1] + " UTC";

    m = /^Today, (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return "今天，" + m[1] + "–" + m[2] + " UTC";

    m = /^(Sun|Mon|Tue|Wed|Thu|Fri|Sat), ([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return WEEKDAYS[m[1]] + "，" + monthDay(m[2], m[3]) + "，" + m[4] + "–" + m[5] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + "，" + m[3] + "–" + m[4] + " UTC";

    // 跨天区间：Nov 21, 23:00 – Nov 22, 02:00 UTC
    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) – ([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + "，" + m[3] + " – " + monthDay(m[4], m[5]) + "，" + m[6] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{2}:\d{2}) UTC$/.exec(text);
    if (m) return monthDay(m[1], m[2]) + " " + m[3] + " UTC";

    m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(text);
    if (m) return m[3] + " 年 " + MONTHS[m[1]] + " " + Number(m[2]) + " 日";

    m = /^([A-Z][a-z]{2}) (\d{1,2})$/.exec(text);
    if (m) return monthDay(m[1], m[2]);

    return null;
  }

  function translateServiceList(list) {
    var parts = list.split(/,?\s+and\s+|,\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var name = SERVICES[parts[i]];
      if (!name) return null;
      out.push(name);
    }
    return out.join("、");
  }

  function translateModelList(list) {
    return list.replace(/,\s+and\s+/g, "、").replace(/,\s+/g, "、").replace(/\s+and\s+/g, " 和 ");
  }

  /** 状态条 aria-label 的尾部：Operational / 事件标题 · 时长。 */
  function translateTail(tail) {
    tail = tail.replace(/[.。]$/, "");
    var parts = tail.split(/\.\s+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!part) continue;
      if (STATUS[part]) {
        out.push(STATUS[part]);
        continue;
      }
      var m = /^(Upstream provider issues|Slow responses|Service unavailable|Intermittent availability|Most requests failing|Elevated error rates) · (.+)$/.exec(part);
      if (m) {
        var dur = m[2] === "ongoing" ? "进行中" : translateDuration(m[2]);
        if (!dur) return null;
        out.push(INCIDENTS[m[1]] + " · " + dur);
        continue;
      }
      if (part === "No data yet") {
        out.push("暂无数据");
        continue;
      }
      return null;
    }
    return out.length ? out.join("。") : null;
  }

  /** 周期标签，可带状态和事件尾部。 */
  function translatePeriod(text) {
    var m = /^(Today|Sun|Mon|Tue|Wed|Thu|Fri|Sat), (?:([A-Z][a-z]{2}) (\d{1,2}), )?(\d{2}:\d{2})[–-](\d{2}:\d{2}) UTC(?:[:.]\s*([\s\S]+))?$/.exec(text);
    if (!m) return null;
    var date;
    if (m[1] === "Today") date = "今天，" + m[4] + "–" + m[5] + " UTC";
    else if (m[2]) date = WEEKDAYS[m[1]] + "，" + monthDay(m[2], m[3]) + "，" + m[4] + "–" + m[5] + " UTC";
    else date = WEEKDAYS[m[1]] + "，" + m[4] + "–" + m[5] + " UTC";
    if (!m[6]) return date;
    var tail = translateTail(m[6]);
    return tail === null ? null : date + "：" + tail;
  }

  function translateUpdated(text) {
    var m = /^Updated (just now|\d+ (?:minute|hour|day)s? ago|[A-Z][a-z]{2} \d{1,2}, \d{2}:\d{2} UTC)(?: · Reconnecting)?$/.exec(text);
    if (!m) return null;
    var when;
    if (m[1] === "just now") when = "刚刚";
    else if (/^\d/.test(m[1])) {
      var ago = /^(\d+) (minute|hour|day)s? ago$/.exec(m[1]);
      if (!ago) return null;
      var unit = { minute: "分钟", hour: "小时", day: "天" }[ago[2]];
      when = ago[1] + " " + unit + "前";
    } else {
      when = translateDate(m[1]);
      if (!when) return null;
    }
    return "更新于 " + when + (text.indexOf("Reconnecting") !== -1 ? " · 正在重新连接" : "");
  }

  function translateShow(text) {
    var m = /^Show (\d+) more incidents$/.exec(text);
    if (m) return "再显示 " + m[1] + " 个事件";
    m = /^Show all (\d+) incidents$/.exec(text);
    if (m) return "显示全部 " + m[1] + " 个事件";
    if (text === "Show fewer") return "显示更少";
    m = /^View all (\d+) updates$/.exec(text);
    if (m) return "查看全部 " + m[1] + " 条更新";
    if (text === "View update") return "查看更新";
    m = /^(\d+) updates?$/.exec(text);
    if (m) return m[1] + " 条更新";
    return null;
  }

  function translateIncidentText(text) {
    var m = /^Started (.+) · (.+) so far$/.exec(text);
    if (m) {
      var start = translateDate(m[1]);
      var dur = translateDuration(m[2]);
      if (!start || !dur) return null;
      return "开始于 " + start + " · " + dur + "至今";
    }

    m = /^Started (.+) · (.+)$/.exec(text);
    if (m) {
      var startPlain = translateDate(m[1]);
      var durPlain = translateDuration(m[2]);
      if (startPlain && durPlain) return "开始于 " + startPlain + " · 已持续 " + durPlain;
    }

    m = /^Recovered at (.+)\. We’ll close this incident if it stays healthy\.$/.exec(text);
    if (m) {
      var at = translateDate(m[1]);
      if (!at) return null;
      return "已于 " + at + " 恢复。如果保持正常，我们将关闭此事件。";
    }

    m = /^No incidents since (.+)\.$/.exec(text);
    if (m) {
      var since = translateDate(m[1]);
      if (!since) return null;
      return "自 " + since + " 起没有事件。";
    }

    m = /^(Upstream provider issues|Slow responses|Service unavailable|Intermittent availability|Most requests failing|Elevated error rates) · (.+)$/.exec(text);
    if (m) {
      var d = m[2] === "ongoing" ? "进行中" : translateDuration(m[2]);
      if (!d) return null;
      return INCIDENTS[m[1]] + " · " + d;
    }

    return null;
  }

  function translateImpact(text) {
    var m = /^Most requests to (.+) are failing\.$/.exec(text);
    if (m) {
      var list = translateServiceList(m[1]);
      return list ? "发往 " + list + " 的大多数请求失败。" : null;
    }
    m = /^Some requests to (.+) are failing\.$/.exec(text);
    if (m) {
      var list2 = translateServiceList(m[1]);
      return list2 ? "发往 " + list2 + " 的部分请求失败。" : null;
    }

    m = /^(.+) are taking longer than usual to (?:start|respond|complete)\.$/.exec(text);
    if (m) {
      var slow = translateServiceList(m[1]);
      return slow ? slow + "响应开始所需时间比平时更长。" : null;
    }

    m = /^(.+) (is|are) (disrupted|degraded|slower than usual to respond|unavailable|partially unavailable)\.$/.exec(text);
    if (m) {
      var names = translateServiceList(m[1]);
      if (!names) return null;
      var predicate = {
        disrupted: "服务中断",
        degraded: "性能下降",
        "slower than usual to respond": "响应比平时慢",
        unavailable: "不可用",
        "partially unavailable": "部分不可用"
      }[m[3]];
      return names + predicate + "。";
    }
    return null;
  }

  function translateModelText(text) {
    var m = /^(Go|Pay-as-you-go|Free inference): (.+) (is|are) seeing (slower responses|increased error rates)\.$/.exec(text);
    if (m) {
      var plan = SERVICES[m[1]];
      return plan + "：" + translateModelList(m[2]) + " 出现" + (m[4] === "slower responses" ? "响应变慢" : "错误率升高") + "。";
    }
    m = /^(Go|Pay-as-you-go|Free inference): (.+) experienced (slower responses|increased error rates)\.$/.exec(text);
    if (m) {
      var plan2 = SERVICES[m[1]];
      return plan2 + "：" + translateModelList(m[2]) + " 出现了" + (m[3] === "slower responses" ? "响应变慢" : "错误率升高") + "。";
    }
    return null;
  }

  function translateSpeed(text) {
    var m = /^([\d.]+) s(?: · ([\d.]+) tok\/s)?$/.exec(text);
    if (m) return m[1] + " 秒" + (m[2] ? " · " + m[2] + " Token/秒" : "");

    m = /^Median over the last five minutes: (.+)$/.exec(text);
    if (m) {
      var body = m[1].replace(/([\d.]+) s to the first token/g, "首个 Token $1 秒")
        .replace(/([\d.]+) tokens per second/g, "每秒 $1 个 Token");
      if (!/[\u3400-\u9fff]/.test(body)) return null;
      return "过去五分钟的中位数：" + body;
    }
    return null;
  }

  function translateHeadline(text) {
    if (text === "OpenCode Status") return "OpenCode 状态";
    var m = /^(.+) · OpenCode Status$/.exec(text);
    if (m) {
      var head = HEADLINES[m[1]] || STATUS[m[1]];
      return head ? head + " · OpenCode 状态" : null;
    }
    return null;
  }

  // 分派顺序即优先级：整段 → 整句 → 状态行 → 服务条 → 方案 → 期间 → 日期 → …
  // 先长后短，避免“Nov 21”被当成普通词条、也避免状态词抢掉含状态词的整句。
  function translate(text) {
    if (!text || !/[A-Za-z]/.test(text)) return null;

    var out = translateHeadline(text);
    if (out !== null) return out;

    out = translateParagraph(text);
    if (out !== null) return out;

    out = translateSentence(text);
    if (out !== null) return out;

    out = translateStatusLine(text);
    if (out !== null) return out;

    out = translateServiceStrip(text);
    if (out !== null) return out;

    out = translatePlanModels(text);
    if (out !== null) return out;

    out = translatePeriod(text);
    if (out !== null) return out;

    out = translateDate(text);
    if (out !== null) return out;

    out = translateUpdated(text);
    if (out !== null) return out;

    out = translateShow(text);
    if (out !== null) return out;

    out = translateIncidentText(text);
    if (out !== null) return out;

    out = translatePlanEvent(text);
    if (out !== null) return out;

    out = translateImpact(text);
    if (out !== null) return out;

    out = translateModelText(text);
    if (out !== null) return out;

    out = translateSpeed(text);
    if (out !== null) return out;

    if (STATUS[text]) return STATUS[text];
    if (ONGOING[text]) return ONGOING[text];

    // 纯时长（"59 min"、"1 hr 20 min"），只在本页生效，不放进全局词库。
    if (/^\d+ (?:min|hr|d)\b/.test(text)) {
      var pure = translateDuration(text);
      if (pure) return pure;
    }
    if (text === "Recovered · Monitoring") return "已恢复 · 监控中";
    if (text === "Resolved") return "已解决";
    if (text === "ongoing") return "进行中";
    if (text === "Monitoring") return "监控中";

    return null;
  }

  var list = (globalThis.OPENCODE_ZH_PRE = globalThis.OPENCODE_ZH_PRE || []);
  list.push(translate);

  // Node 测试入口；浏览器中 module 不存在，不会执行。
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { translate: translate, translateDate: translateDate, translateDuration: translateDuration };
  }
})();
