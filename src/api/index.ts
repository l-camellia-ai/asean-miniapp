// Supabase 配置（与 Web 端共用同一个后端）
const SUPABASE_URL = 'https://klkiznwtbeiqezhfbpzf.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbG...' // 替换为完整 key

// 基础请求封装
const BASE_URL = `${SUPABASE_URL}/rest/v1`
const AUTH_URL = `${SUPABASE_URL}/auth/v1`

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  headers?: Record<string, string>
  auth?: boolean
}

function getToken(): string {
  return uni.getStorageSync('access_token') || ''
}

export async function request<T = any>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', data, headers = {}, auth = true } = options

  const reqHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
    ...headers,
  }

  if (auth && getToken()) {
    reqHeaders['Authorization'] = `Bearer ${getToken()}`
  }

  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}${path}`,
      method,
      data,
      header: reqHeaders,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T)
        } else {
          reject(new Error(`请求失败: ${res.statusCode} ${JSON.stringify(res.data)}`))
        }
      },
      fail: (err) => reject(new Error(err.errMsg)),
    })
  })
}

// Auth API
export async function signInWithPhone(phone: string, password: string) {
  const res = await request<any>(`${AUTH_URL}/token?grant_type=password`, {
    method: 'POST',
    data: { phone, password },
    auth: false,
  })
  return res
}

export async function signUp(phone: string, password: string, name: string) {
  const res = await request<any>(`${AUTH_URL}/signup`, {
    method: 'POST',
    data: {
      phone,
      password,
      data: { name },
    },
    auth: false,
  })
  return res
}

// 用户资料
export async function getProfile(userId: string) {
  return request<any>(`/profiles?id=eq.${userId}&select=*`)
}

export async function updateProfile(userId: string, data: Record<string, any>) {
  return request(`/profiles?id=eq.${userId}`, {
    method: 'PATCH',
    data,
  })
}

// 学习进度
export async function getLearningProgress(userId: string) {
  return request<any>(`/learning_progress?user_id=eq.${userId}&select=*`)
}

export async function updateLearningProgress(userId: string, data: Record<string, any>) {
  return request(`/learning_progress?user_id=eq.${userId}`, {
    method: 'PATCH',
    data,
  })
}

// 情景对话
export async function getScenarios() {
  return request<any[]>('/scenarios?select=*')
}

export async function getScenarioById(id: string) {
  return request<any>(`/scenarios?id=eq.${id}&select=*`)
}

// 每日挑战
export async function getDailyChallenge(date: string) {
  return request<any>(`/daily_challenges?date=eq.${date}&select=*`)
}

export async function submitChallengeAnswer(userId: string, challengeId: string, answer: any) {
  return request('/challenge_submissions', {
    method: 'POST',
    data: {
      user_id: userId,
      challenge_id: challengeId,
      answer,
    },
  })
}

// AI 对话
export async function sendChatMessage(scenarioId: string, message: string, history: any[]) {
  // 这里对接阿里云百炼智能体 API
  // 暂时用 Supabase Edge Function 代理
  return request<any>('/functions/v1/ai-chat', {
    method: 'POST',
    data: {
      scenario_id: scenarioId,
      message,
      history,
    },
  })
}
