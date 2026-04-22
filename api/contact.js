const FEISHU_TOKEN_URL = 'https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal';

const DEFAULT_TIMEOUT_MS = 10000;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const DEFAULT_RATE_LIMIT_MAX = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\-\s()]{6,20}$/;

const rateLimitStore = new Map();

function required(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function limitLength(value, maxLength) {
  return required(value).slice(0, maxLength);
}

function parseEnvNumber(name, fallback) {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }

  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function normalizeOrigin(urlLike) {
  try {
    return new URL(urlLike).origin;
  } catch {
    return null;
  }
}

function parseAllowedOrigins() {
  const fromEnv = required(process.env.ALLOWED_ORIGINS);
  if (fromEnv) {
    return new Set(
      fromEnv
        .split(',')
        .map((item) => normalizeOrigin(item.trim()))
        .filter(Boolean),
    );
  }

  const fallback = new Set();
  const siteUrl = required(process.env.VITE_SITE_URL);
  const siteOrigin = siteUrl ? normalizeOrigin(siteUrl) : null;
  if (siteOrigin) {
    fallback.add(siteOrigin);
  }

  if (process.env.NODE_ENV !== 'production') {
    fallback.add('http://localhost:5173');
    fallback.add('http://127.0.0.1:5173');
  }

  return fallback;
}

function getRequestHeader(req, name) {
  const headers = req?.headers ?? {};
  if (typeof headers.get === 'function') {
    return headers.get(name) || headers.get(name.toLowerCase()) || '';
  }

  const lower = name.toLowerCase();
  return headers[name] || headers[lower] || '';
}

function getRequestOrigin(req) {
  const origin = required(getRequestHeader(req, 'origin'));
  if (origin) {
    return normalizeOrigin(origin);
  }

  const referer = required(getRequestHeader(req, 'referer'));
  if (referer) {
    return normalizeOrigin(referer);
  }

  return null;
}

function isOriginAllowed(origin, allowedOrigins) {
  if (!origin) {
    return true;
  }

  if (allowedOrigins.size === 0) {
    return true;
  }

  return allowedOrigins.has(origin);
}

function setCorsHeaders(res, origin, allowedOrigins) {
  const allowOrigin = origin && isOriginAllowed(origin, allowedOrigins) ? origin : '*';
  res.setHeader('Access-Control-Allow-Origin', allowOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');
}

function getClientIp(req) {
  const forwardedFor = required(getRequestHeader(req, 'x-forwarded-for'));
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }

  const realIp = required(getRequestHeader(req, 'x-real-ip'));
  if (realIp) {
    return realIp;
  }

  return required(req?.socket?.remoteAddress) || 'unknown';
}

function touchRateLimit(key, windowMs, maxRequests) {
  const now = Date.now();

  for (const [storedKey, meta] of rateLimitStore.entries()) {
    if (now - meta.firstRequestAt > windowMs) {
      rateLimitStore.delete(storedKey);
    }
  }

  const current = rateLimitStore.get(key);
  if (!current || now - current.firstRequestAt > windowMs) {
    rateLimitStore.set(key, { count: 1, firstRequestAt: now });
    return { blocked: false, retryAfter: 0, remaining: Math.max(maxRequests - 1, 0) };
  }

  current.count += 1;

  if (current.count > maxRequests) {
    const retryAfterMs = Math.max(windowMs - (now - current.firstRequestAt), 0);
    return {
      blocked: true,
      retryAfter: Math.ceil(retryAfterMs / 1000),
      remaining: 0,
    };
  }

  return {
    blocked: false,
    retryAfter: 0,
    remaining: Math.max(maxRequests - current.count, 0),
  };
}

function validatePayload(input) {
  const payload = {
    name: limitLength(input?.name, 50),
    company: limitLength(input?.company, 80),
    phone: limitLength(input?.phone, 30),
    email: limitLength(input?.email, 100),
    service: limitLength(input?.service, 80),
    message: limitLength(input?.message, 3000),
    source: limitLength(input?.source, 120),
    submittedAt: required(input?.submittedAt) || new Date().toISOString(),
    honeypot: required(input?.website || input?.homepage || input?.url || ''),
  };

  if (payload.honeypot) {
    return { ok: false, field: 'honeypot', message: 'Invalid request.' };
  }

  if (!payload.name || payload.name.length < 2) {
    return { ok: false, field: 'name', message: 'Name is required and must be at least 2 characters.' };
  }

  if (!payload.phone || !PHONE_PATTERN.test(payload.phone)) {
    return { ok: false, field: 'phone', message: 'Phone format is invalid.' };
  }

  if (!payload.email || !EMAIL_PATTERN.test(payload.email)) {
    return { ok: false, field: 'email', message: 'Email format is invalid.' };
  }

  if (!payload.service) {
    return { ok: false, field: 'service', message: 'Service is required.' };
  }

  if (!payload.message || payload.message.length < 5) {
    return { ok: false, field: 'message', message: 'Message is required and must be at least 5 characters.' };
  }

  const submittedAtMs = Date.parse(payload.submittedAt);
  if (!Number.isFinite(submittedAtMs)) {
    payload.submittedAt = new Date().toISOString();
  }

  return { ok: true, payload };
}

async function fetchJsonWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    const data = await response.json();
    return { response, data };
  } finally {
    clearTimeout(timer);
  }
}

async function getTenantAccessToken(appId, appSecret, timeoutMs) {
  const { response, data } = await fetchJsonWithTimeout(
    FEISHU_TOKEN_URL,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        app_id: appId,
        app_secret: appSecret,
      }),
    },
    timeoutMs,
  );

  if (!response.ok || data.code !== 0 || !data.tenant_access_token) {
    throw new Error('Failed to get Feishu tenant_access_token.');
  }

  return data.tenant_access_token;
}

async function resolveTableId(tenantAccessToken, appToken, configuredTableId, configuredTableName, timeoutMs) {
  if (configuredTableId) {
    return configuredTableId;
  }

  const { response, data } = await fetchJsonWithTimeout(
    `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables?page_size=100`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${tenantAccessToken}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
    timeoutMs,
  );

  const items = data?.data?.items ?? [];
  if (!response.ok || data.code !== 0 || !Array.isArray(items) || items.length === 0) {
    throw new Error('Failed to list Bitable tables.');
  }

  if (configuredTableName) {
    const matched = items.find((item) => item?.name === configuredTableName);
    if (matched?.table_id) {
      return matched.table_id;
    }
  }

  return items[0]?.table_id;
}

function getFieldNameMap() {
  return {
    name: process.env.FEISHU_FIELD_NAME_NAME || 'Name',
    company: process.env.FEISHU_FIELD_NAME_COMPANY || 'Company',
    phone: process.env.FEISHU_FIELD_NAME_PHONE || 'Phone',
    email: process.env.FEISHU_FIELD_NAME_EMAIL || 'Email',
    service: process.env.FEISHU_FIELD_NAME_SERVICE || 'Service',
    message: process.env.FEISHU_FIELD_NAME_MESSAGE || 'Message',
    source: process.env.FEISHU_FIELD_NAME_SOURCE || 'SourcePage',
    submittedAt: process.env.FEISHU_FIELD_NAME_SUBMITTED_AT || 'SubmittedAt',
  };
}

function buildFeishuFields(payload, fieldNameMap) {
  return {
    [fieldNameMap.name]: payload.name,
    [fieldNameMap.company]: payload.company,
    [fieldNameMap.phone]: payload.phone,
    [fieldNameMap.email]: payload.email,
    [fieldNameMap.service]: payload.service,
    [fieldNameMap.message]: payload.message,
    [fieldNameMap.source]: payload.source,
    [fieldNameMap.submittedAt]: payload.submittedAt,
  };
}

async function listTableFields(tenantAccessToken, appToken, tableId, timeoutMs) {
  const { response, data } = await fetchJsonWithTimeout(
    `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/fields?page_size=500`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${tenantAccessToken}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
    timeoutMs,
  );

  const items = data?.data?.items ?? [];
  if (!response.ok || data.code !== 0 || !Array.isArray(items)) {
    throw new Error('Failed to list Bitable fields.');
  }

  return items;
}

async function createTextField(tenantAccessToken, appToken, tableId, fieldName, timeoutMs) {
  const { response, data } = await fetchJsonWithTimeout(
    `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/fields`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${tenantAccessToken}`,
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        field_name: fieldName,
        type: 1,
      }),
    },
    timeoutMs,
  );

  if (!response.ok || data.code !== 0) {
    throw new Error(`Failed to create field: ${fieldName}`);
  }
}

async function ensureFields(tenantAccessToken, appToken, tableId, fieldNames, autoCreate, timeoutMs) {
  const existingFields = await listTableFields(tenantAccessToken, appToken, tableId, timeoutMs);
  const existingNameSet = new Set(existingFields.map((item) => item?.field_name).filter(Boolean));
  const missingFieldNames = fieldNames.filter((name) => !existingNameSet.has(name));

  if (missingFieldNames.length === 0) {
    return;
  }

  if (!autoCreate) {
    throw new Error(`Missing fields in Bitable table: ${missingFieldNames.join(', ')}`);
  }

  for (const fieldName of missingFieldNames) {
    await createTextField(tenantAccessToken, appToken, tableId, fieldName, timeoutMs);
  }
}

function sendJson(res, status, payload) {
  return res.status(status).json(payload);
}

export default async function handler(req, res) {
  const timeoutMs = parseEnvNumber('FEISHU_TIMEOUT_MS', DEFAULT_TIMEOUT_MS);
  const rateLimitWindowMs = parseEnvNumber('CONTACT_RATE_LIMIT_WINDOW_MS', DEFAULT_RATE_LIMIT_WINDOW_MS);
  const rateLimitMax = parseEnvNumber('CONTACT_RATE_LIMIT_MAX', DEFAULT_RATE_LIMIT_MAX);
  const allowedOrigins = parseAllowedOrigins();
  const requestOrigin = getRequestOrigin(req);

  setCorsHeaders(res, requestOrigin, allowedOrigins);

  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, null);
  }

  if (!isOriginAllowed(requestOrigin, allowedOrigins)) {
    return sendJson(res, 403, {
      ok: false,
      code: 'FORBIDDEN_ORIGIN',
      message: 'Origin not allowed.',
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return sendJson(res, 405, {
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Method Not Allowed',
    });
  }

  const clientIp = getClientIp(req);
  const rateLimit = touchRateLimit(`${clientIp}:${requestOrigin || 'unknown'}`, rateLimitWindowMs, rateLimitMax);
  res.setHeader('X-RateLimit-Remaining', String(rateLimit.remaining));

  if (rateLimit.blocked) {
    res.setHeader('Retry-After', String(rateLimit.retryAfter));
    return sendJson(res, 429, {
      ok: false,
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many requests. Please try again later.',
      retryAfter: rateLimit.retryAfter,
    });
  }

  const appId = process.env.FEISHU_APP_ID;
  const appSecret = process.env.FEISHU_APP_SECRET;
  const appToken = process.env.FEISHU_BITABLE_APP_TOKEN;
  const tableId = process.env.FEISHU_BITABLE_TABLE_ID;
  const tableName = process.env.FEISHU_BITABLE_TABLE_NAME;
  const autoCreateFields = (process.env.FEISHU_AUTO_CREATE_FIELDS || 'true').toLowerCase() === 'true';

  if (!appId || !appSecret || !appToken) {
    return sendJson(res, 500, {
      ok: false,
      code: 'SERVER_CONFIG_ERROR',
      message: 'Missing Feishu config on server environment variables.',
    });
  }

  const validation = validatePayload(req.body ?? {});
  if (!validation.ok) {
    return sendJson(res, 400, {
      ok: false,
      code: 'VALIDATION_ERROR',
      field: validation.field,
      message: validation.message,
    });
  }

  const payload = validation.payload;

  try {
    const tenantAccessToken = await getTenantAccessToken(appId, appSecret, timeoutMs);
    const resolvedTableId = await resolveTableId(tenantAccessToken, appToken, tableId, tableName, timeoutMs);

    if (!resolvedTableId) {
      return sendJson(res, 500, {
        ok: false,
        code: 'TABLE_RESOLVE_FAILED',
        message: 'Failed to resolve Bitable table_id.',
      });
    }

    const fieldNameMap = getFieldNameMap();
    const fieldsPayload = buildFeishuFields(payload, fieldNameMap);

    await ensureFields(
      tenantAccessToken,
      appToken,
      resolvedTableId,
      Object.values(fieldNameMap),
      autoCreateFields,
      timeoutMs,
    );

    const { response: createRecordResponse, data: createRecordData } = await fetchJsonWithTimeout(
      `https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${resolvedTableId}/records`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${tenantAccessToken}`,
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify({
          fields: fieldsPayload,
        }),
      },
      timeoutMs,
    );

    if (!createRecordResponse.ok || createRecordData.code !== 0) {
      return sendJson(res, 502, {
        ok: false,
        code: 'FEISHU_WRITE_FAILED',
        message: 'Failed to write record into Feishu Bitable.',
        details: createRecordData.msg || null,
      });
    }

    return sendJson(res, 200, {
      ok: true,
      code: 'SUCCESS',
      tableId: resolvedTableId,
      recordId: createRecordData.data?.record?.record_id || null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error.';

    return sendJson(res, 500, {
      ok: false,
      code: 'INTERNAL_ERROR',
      message,
    });
  }
}
