// Mock API — 所有数据本地模拟，不依赖后端

// ============ 情景对话 ============

export interface Scenario {
  id: string
  title: string
  description: string
  country: string
  countryFlag: string
  category: string
  level: 'beginner' | 'intermediate' | 'advanced'
  levelText: string
  duration: number
  plays: number
}

export const mockScenarios: Scenario[] = [
  { id: '1', title: '越南工厂询价', description: '与越南供应商进行产品询价对话，练习价格谈判和交期确认', country: '越南', countryFlag: '🇻🇳', category: 'negotiation', level: 'beginner', levelText: '初级', duration: 10, plays: 328 },
  { id: '2', title: '泰国展会产品介绍', description: '在曼谷展会上向泰国客户介绍公司产品，练习英语表达和跨文化沟通', country: '泰国', countryFlag: '🇹🇭', category: 'reception', level: 'intermediate', levelText: '中级', duration: 15, plays: 256 },
  { id: '3', title: '印尼供应商付款谈判', description: '与印尼供应商讨论付款方式和账期，练习商业谈判策略', country: '印尼', countryFlag: '🇮🇩', category: 'negotiation', level: 'advanced', levelText: '高级', duration: 20, plays: 189 },
  { id: '4', title: '新加坡客户视频会议', description: '与新加坡客户进行线上季度回顾会议，练习商务汇报和讨论', country: '新加坡', countryFlag: '🇸🇬', category: 'meeting', level: 'intermediate', levelText: '中级', duration: 15, plays: 412 },
  { id: '5', title: '马来西亚订单跟进电话', description: '致电马来西亚客户跟进订单进度，练习电话沟通和问题处理', country: '马来西亚', countryFlag: '🇲🇾', category: 'phone', level: 'beginner', levelText: '初级', duration: 8, plays: 567 },
  { id: '6', title: '菲律宾售后投诉处理', description: '处理菲律宾客户的售后投诉，练习危机沟通和解决方案表达', country: '菲律宾', countryFlag: '🇵🇭', category: 'crossborder', level: 'intermediate', levelText: '中级', duration: 12, plays: 198 },
  { id: '7', title: '越南物流方案讨论', description: '与越南物流商讨论运输方案和清关流程', country: '越南', countryFlag: '🇻🇳', category: 'crossborder', level: 'intermediate', levelText: '中级', duration: 15, plays: 145 },
  { id: '8', title: '泰国合作伙伴签约', description: '与泰国合作伙伴讨论合同条款并完成签约流程', country: '泰国', countryFlag: '🇹🇭', category: 'negotiation', level: 'advanced', levelText: '高级', duration: 25, plays: 89 },
]

// ============ AI 对话 Mock ============

export interface ChatMessage {
  role: 'user' | 'ai' | 'system'
  content: string
  translation?: string
  showTranslation?: boolean
}

// 每个场景的 AI 对话剧本
const scenarioScripts: Record<string, { opener: string; openerTranslation: string; replies: Array<{ trigger: string[]; reply: string; translation: string }> }> = {
  '1': {
    opener: "Hello! Welcome to our factory. I'm Nguyen, the sales manager. I understand you're interested in our products. What items are you looking for?",
    openerTranslation: '你好！欢迎来到我们工厂。我是阮，销售经理。我了解到你对我们的产品感兴趣。你在找什么产品？',
    replies: [
      { trigger: ['price', 'cost', 'how much'], reply: "For the electronic components you mentioned, our unit price is $12.50 FOB Ho Chi Minh City. For orders over 10,000 pieces, we can offer a 10% discount.", translation: '你提到的电子元件，我们的单价是胡志明市离岸价12.50美元。订单超过1万件，我们可以打9折。' },
      { trigger: ['sample', 'test'], reply: "We can send you 50 free samples for quality testing. The shipping cost would be about $35 by express. Would you like to proceed?", translation: '我们可以免费寄50个样品供质量测试。快递费大约35美元。你想继续吗？' },
      { trigger: ['delivery', 'time', 'when', 'ship'], reply: "Our standard lead time is 25-30 days after order confirmation. For urgent orders, we can do 15 days with a 5% rush fee.", translation: '我们的标准交期是订单确认后25-30天。加急订单15天可以完成，需要加收5%的加急费。' },
      { trigger: ['quality', 'certificate', 'test'], reply: "All our products have ISO 9001 and CE certification. We also have RoHS compliance for the European market. I can send you the certificates.", translation: '我们所有产品都有ISO 9001和CE认证，还有欧洲市场的RoHS合规证书。我可以发给你。' },
      { trigger: ['payment', 'pay', 'terms'], reply: "We accept T/T 30% deposit and 70% before shipment. For long-term partners, we can offer L/C at sight.", translation: '我们接受30%电汇定金+70%发货前付清。长期合作伙伴可以接受即期信用证。' },
      { trigger: ['discount', 'cheaper', 'lower'], reply: "I appreciate your interest. If you can commit to a yearly volume of 50,000 pieces, I can offer $11.00 per unit. That's our best price.", translation: '感谢你的意向。如果你能承诺年采购量5万件，我可以给到11美元/件。这是我们的最低价了。' },
      { trigger: ['thank', 'good', 'great', 'deal'], reply: "It's a pleasure doing business with you. I'll prepare the proforma invoice and send it to your email by tomorrow. Looking forward to our cooperation!", translation: '很高兴和你做生意。我会准备形式发票，明天发到你的邮箱。期待我们的合作！' },
    ],
  },
  '2': {
    opener: "Sawasdee ka! Welcome to our booth at the Bangkok Trade Fair. I'm Siriporn, export manager. Are you interested in our Thai handicraft products?",
    openerTranslation: '你好！欢迎来到我们在曼谷展会的展位。我是Siriporn，出口经理。你对我们泰国的手工艺品感兴趣吗？',
    replies: [
      { trigger: ['product', 'catalog', 'range'], reply: "We have three main categories: silk products, wooden crafts, and ceramic ware. Our silk scarves are especially popular in the ASEAN market.", translation: '我们有三大类产品：丝绸制品、木制工艺品和陶瓷制品。我们的丝巾在东盟市场特别受欢迎。' },
      { trigger: ['price', 'how much', 'cost'], reply: "Our wholesale prices range from $3 to $45 per piece depending on the category. For the silk scarves, it's $15 each for a minimum order of 200 pieces.", translation: '批发价根据品类从3到45美元不等。丝巾最低起订量200条，每条15美元。' },
      { trigger: ['custom', 'design', 'logo'], reply: "Yes, we offer OEM and ODM services. We can print your logo on the products. The minimum order for custom design is 500 pieces per style.", translation: '是的，我们提供OEM和ODM服务。可以在产品上印你的logo。定制款式的最低起订量是每款500件。' },
      { trigger: ['ship', 'delivery', 'logistics'], reply: "We can arrange FOB Bangkok or CIF to your destination port. Typical shipping time to China is about 5-7 days by sea.", translation: '我们可以安排曼谷离岸价或到你目的港的到岸价。海运到中国大约5-7天。' },
      { trigger: ['quality', 'handmade'], reply: "All our products are handmade by local artisans in Chiang Mai. Each piece goes through three rounds of quality inspection before shipping.", translation: '我们所有产品都是清迈当地工匠手工制作的。每件产品在发货前都经过三轮质量检查。' },
      { trigger: ['thank', 'great', 'nice'], reply: "Thank you for visiting our booth! Here's my business card. Please feel free to contact me on LINE or WhatsApp. Ka kun ka!", translation: '谢谢你参观我们的展位！这是我的名片。欢迎通过LINE或WhatsApp联系我。谢谢！' },
    ],
  },
}

// 默认脚本（没有专属脚本的场景用这个）
const defaultScript = {
  opener: "Hello! Welcome. I'm ready to discuss business with you. What would you like to talk about?",
  openerTranslation: '你好！欢迎。我准备好和你讨论业务了。你想聊什么？',
  replies: [
    { trigger: ['price', 'cost'], reply: "Let me check our price list. For this product, we can offer a competitive price of $20 per unit for bulk orders.", translation: '让我查一下价格表。这个产品批量订单我们可以给到每件20美元的优惠价。' },
    { trigger: ['delivery', 'time'], reply: "Our standard delivery time is 3-4 weeks. We can arrange express shipping if you need it sooner.", translation: '我们的标准交期是3-4周。如果你需要更快，可以安排快递发货。' },
    { trigger: ['quality'], reply: "Quality is our top priority. All products undergo strict QC inspection and come with a 1-year warranty.", translation: '质量是我们的首要任务。所有产品都经过严格的QC检验，并附带1年保修。' },
    { trigger: ['payment'], reply: "We accept T/T, L/C, and Western Union. Standard terms are 30% deposit, balance before shipment.", translation: '我们接受电汇、信用证和西联汇款。标准条款是30%定金，发货前付清余款。' },
    { trigger: ['thank', 'good'], reply: "Thank you for your time! I'll send you a detailed quotation by email. Looking forward to working with you.", translation: '感谢你的时间！我会通过邮件发给你详细报价。期待与你合作。' },
  ],
}

export function getScenarioScript(scenarioId: string) {
  return scenarioScripts[scenarioId] || defaultScript
}

export function findReply(scenarioId: string, userMessage: string): { reply: string; translation: string } {
  const script = getScenarioScript(scenarioId)
  const lower = userMessage.toLowerCase()

  for (const item of script.replies) {
    if (item.trigger.some(t => lower.includes(t))) {
      return { reply: item.reply, translation: item.translation }
    }
  }

  // 通用回复
  const fallbacks = [
    { reply: "That's an interesting point. Could you tell me more about what you're looking for?", translation: '这是个有趣的观点。你能告诉我更多你在找什么吗？' },
    { reply: "I understand. Let me see what I can do for you. Is there anything specific you'd like to discuss?", translation: '我理解。让我看看能为你做什么。你有什么特别想讨论的吗？' },
    { reply: "Sure, I can help with that. Let me check our latest offers for you.", translation: '当然，我可以帮忙。让我查一下我们最新的优惠。' },
    { reply: "Good question! In our experience, the best approach would be to start with a trial order. What do you think?", translation: '好问题！根据我们的经验，最好的方式是从试订单开始。你觉得怎么样？' },
  ]
  return fallbacks[Math.floor(Math.random() * fallbacks.length)]
}

// ============ 每日挑战 Mock ============

export interface Question {
  type: string
  question: string
  options: string[]
  answer: number
  explanation: string
}

export const mockQuestions: Record<string, Question[]> = {
  default: [
    {
      type: '听力理解',
      question: '越南供应商说 "The price is negotiable for bulk orders" 是什么意思？',
      options: ['价格固定不变', '大批量订单价格可以商量', '不接受大订单', '需要预付全款'],
      answer: 1,
      explanation: '"negotiable" 意为"可协商的"。供应商表示大批量订单的价格可以谈判，这是商务谈判中常见的策略。',
    },
    {
      type: '情景选择',
      question: '与泰国客户初次见面时，以下哪种问候方式最合适？',
      options: ['直接握手并交换名片', '双手合十行合十礼（Wai），微微鞠躬', '拥抱对方表示热情', '点头即可，不需要特别礼节'],
      answer: 1,
      explanation: '在泰国商务场合，合十礼（Wai）是最传统的问候方式。双手合十放在胸前，微微鞠躬，表示尊重。',
    },
    {
      type: '术语应用',
      question: '"We need to discuss the L/C terms before signing the contract." 中 L/C 是指什么？',
      options: ['Labor Cost（人工成本）', 'Letter of Credit（信用证）', 'Local Customs（当地习俗）', 'Logistics Center（物流中心）'],
      answer: 1,
      explanation: 'L/C = Letter of Credit（信用证），是国际贸易中最常用的支付方式之一，由银行作为中间担保。',
    },
    {
      type: '文化知识',
      question: '在印尼商务场合，递名片时应该用哪只手？',
      options: ['左手', '右手', '双手', '都可以'],
      answer: 2,
      explanation: '在印尼（以及很多东南亚国家），递名片或物品时用双手表示尊重。如果只能用一只手，应该用右手，因为左手在穆斯林文化中被认为不洁。',
    },
    {
      type: '翻译选择',
      question: '"We need to iron out the details before we can move forward." 的正确翻译是？',
      options: ['我们需要熨衣服后再前进', '我们需要先解决细节问题才能继续推进', '我们需要在铁路上前进', '我们需要先整理文件'],
      answer: 1,
      explanation: '"iron out" 是商务英语常用短语，意为"解决、消除（问题/分歧）"。整句意思是"在继续推进之前，我们需要先解决细节问题"。',
    },
  ],
}

// ============ 学习数据 Mock ============

export interface LearningStats {
  totalMinutes: number
  totalScenarios: number
  streak: number
  points: number
  abilities: { name: string; score: number; color: string }[]
  progress: { name: string; icon: string; percent: number; color: string }[]
  learnedDates: number[]
}

export function getMockLearningData(): LearningStats {
  return {
    totalMinutes: 128,
    totalScenarios: 5,
    streak: 3,
    points: 350,
    abilities: [
      { name: '语言准确性', score: 72, color: '#1A73E8' },
      { name: '文化适配性', score: 58, color: '#34A853' },
      { name: '商务策略', score: 65, color: '#FBBC04' },
      { name: '谈判技巧', score: 45, color: '#EA4335' },
      { name: '沟通效率', score: 80, color: '#9C27B0' },
      { name: '跨文化意识', score: 55, color: '#FF9800' },
    ],
    progress: [
      { name: '商务谈判', icon: '🤝', percent: 60, color: '#1A73E8' },
      { name: '电话沟通', icon: '📞', percent: 40, color: '#34A853' },
      { name: '跨境电商', icon: '🌏', percent: 25, color: '#FBBC04' },
      { name: '会议表达', icon: '💼', percent: 35, color: '#9C27B0' },
    ],
    learnedDates: [1, 2, 3, 5, 6, 8, 9, 10, 12, 14, 15, 16],
  }
}

// ============ 用户 Mock ============

export function mockLogin(phone: string, _password: string) {
  return {
    token: 'mock_token_' + Date.now(),
    user: {
      id: 'user_' + Date.now(),
      name: '同学' + phone.slice(-4),
      avatar: '',
      phone,
    },
  }
}

export function mockWechatLogin() {
  return {
    token: 'wx_token_' + Date.now(),
    user: {
      id: 'wx_user_' + Date.now(),
      name: '微信用户',
      avatar: '',
      phone: '',
    },
  }
}
