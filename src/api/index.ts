// API 入口 — 全部走 mock，不依赖后端
export { mockScenarios, findReply, getScenarioScript, getMockLearningData, mockQuestions, mockLogin, mockWechatLogin } from './mock'
export type { Scenario, ChatMessage, Question, LearningStats } from './mock'
