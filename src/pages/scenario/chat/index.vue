<template>
  <view class="chat-page">
    <!-- 场景信息 -->
    <view class="scenario-info" v-if="scenario">
      <text class="scenario-title">{{ scenario.title }}</text>
      <text class="scenario-country">{{ scenario.countryFlag }} {{ scenario.country }} · {{ scenario.levelText }}</text>
    </view>

    <!-- 对话区域 -->
    <scroll-view
      scroll-y
      class="chat-scroll"
      :scroll-into-view="scrollToId"
      :scroll-with-animation="true"
    >
      <!-- 系统提示 -->
      <view class="system-msg" id="sys">
        <view class="system-bubble">
          <text>🎭 场景已加载，AI对手已就位。请用英语开始对话！</text>
        </view>
      </view>

      <!-- 消息列表 -->
      <view
        v-for="(msg, index) in messages"
        :key="index"
        :id="'msg-' + index"
        :class="msg.role === 'user' ? 'msg-user' : 'msg-ai'"
      >
        <!-- AI 消息 -->
        <view class="msg-ai-wrap" v-if="msg.role === 'ai'">
          <view class="avatar ai-avatar">🤖</view>
          <view class="bubble ai-bubble">
            <text>{{ msg.content }}</text>
            <view class="msg-actions" v-if="msg.translation">
              <text class="translation-toggle" @tap="msg.showTranslation = !msg.showTranslation">
                {{ msg.showTranslation ? '隐藏翻译' : '查看翻译' }}
              </text>
              <view class="translation" v-if="msg.showTranslation">
                <text>{{ msg.translation }}</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 用户消息 -->
        <view class="msg-user-wrap" v-else>
          <view class="bubble user-bubble">
            <text>{{ msg.content }}</text>
          </view>
          <view class="avatar user-avatar">👤</view>
        </view>
      </view>

      <!-- AI 思考中 -->
      <view class="msg-ai" v-if="aiTyping">
        <view class="msg-ai-wrap">
          <view class="avatar ai-avatar">🤖</view>
          <view class="bubble ai-bubble typing">
            <view class="typing-dots">
              <view class="dot"></view>
              <view class="dot"></view>
              <view class="dot"></view>
            </view>
          </view>
        </view>
      </view>

      <view id="chat-bottom" style="height: 20rpx;"></view>
    </scroll-view>

    <!-- 输入区域 -->
    <view class="input-area">
      <!-- 语音按钮 -->
      <view class="voice-btn" @tap="toggleVoice" :class="{ recording: isRecording }">
        <text>{{ isRecording ? '🔴' : '🎙️' }}</text>
      </view>

      <!-- 文字输入 -->
      <input
        v-model="inputText"
        class="chat-input"
        placeholder="用英语输入回复..."
        :disabled="isRecording"
        @confirm="sendMessage"
        confirm-type="send"
      />

      <!-- 发送按钮 -->
      <view class="send-btn" :class="{ active: inputText.trim() }" @tap="sendMessage">
        <text>发送</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

interface ChatMessage {
  role: 'user' | 'ai'
  content: string
  translation?: string
  showTranslation?: boolean
}

const scenario = ref<any>(null)
const messages = ref<ChatMessage[]>([])
const inputText = ref('')
const aiTyping = ref(false)
const scrollToId = ref('')
const isRecording = ref(false)

// 录音管理
const recorderManager = uni.getRecorderManager()

onLoad((options) => {
  if (options?.id) {
    loadScenario(options.id)
  }
})

function loadScenario(id: string) {
  // 模拟加载场景数据
  scenario.value = {
    id,
    title: '越南工厂询价',
    country: '越南',
    countryFlag: '🇻🇳',
    levelText: '初级',
  }

  // AI 开场白
  messages.value = [
    {
      role: 'ai',
      content: 'Hello! Welcome to our factory. I am Nguyen, the sales manager. I understand you are interested in our products. What items are you looking for?',
      translation: '你好！欢迎来到我们工厂。我是阮，销售经理。我了解到你对我们的产品感兴趣。你在找什么产品？',
      showTranslation: false,
    },
  ]
}

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text) return

  // 添加用户消息
  messages.value.push({ role: 'user', content: text })
  inputText.value = ''

  // 滚动到底部
  await scrollToBottom()

  // AI 回复
  aiTyping.value = true
  await scrollToBottom()

  // TODO: 调用 AI API
  setTimeout(() => {
    aiTyping.value = false
    messages.value.push({
      role: 'ai',
      content: generateMockReply(text),
      translation: '（AI 模拟回复 - 正式版将接入智能体 API）',
      showTranslation: false,
    })
    scrollToBottom()
  }, 1500)
}

function generateMockReply(input: string): string {
  const replies = [
    "That's a great choice! We have that product in several specifications. What quantity are you looking at?",
    "I can offer you a competitive price. For a sample order, the unit price would be around $15 FOB.",
    "We can arrange the shipment within 30 days after receiving your deposit. Would that work for you?",
    "Let me check with our production team and get back to you with a detailed quotation by tomorrow.",
    "Our products have been exported to many countries in Southeast Asia. Quality is our top priority.",
  ]
  return replies[Math.floor(Math.random() * replies.length)]
}

async function scrollToBottom() {
  await nextTick()
  scrollToId.value = ''
  setTimeout(() => {
    scrollToId.value = 'chat-bottom'
  }, 50)
}

function toggleVoice() {
  if (isRecording.value) {
    recorderManager.stop()
    isRecording.value = false
  } else {
    isRecording.value = true
    recorderManager.start({
      format: 'mp3',
      duration: 60000,
    })
  }
}

recorderManager.onStop((res) => {
  isRecording.value = false
  if (res.tempFilePath) {
    // TODO: 发送语音到后端进行语音识别 (ASR)
    showToast('语音识别功能开发中')
  }
})

function showToast(msg: string) {
  uni.showToast({ title: msg, icon: 'none' })
}
</script>

<style scoped>
.chat-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.scenario-info {
  background: #fff;
  padding: 16rpx 24rpx;
  border-bottom: 1rpx solid #eee;
}

.scenario-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  display: block;
}

.scenario-country {
  font-size: 24rpx;
  color: #666;
}

.chat-scroll {
  flex: 1;
  padding: 24rpx;
}

/* 系统消息 */
.system-msg {
  text-align: center;
  margin-bottom: 24rpx;
}

.system-bubble {
  display: inline-block;
  background: #E8F0FE;
  color: #1A73E8;
  font-size: 24rpx;
  padding: 12rpx 24rpx;
  border-radius: 16rpx;
}

/* 消息 */
.msg-user {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 24rpx;
}

.msg-ai {
  margin-bottom: 24rpx;
}

.msg-user-wrap {
  display: flex;
  gap: 12rpx;
  max-width: 80%;
}

.msg-ai-wrap {
  display: flex;
  gap: 12rpx;
  max-width: 80%;
}

.avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  flex-shrink: 0;
}

.bubble {
  padding: 20rpx 24rpx;
  border-radius: 20rpx;
  font-size: 28rpx;
  line-height: 1.6;
}

.ai-bubble {
  background: #fff;
  color: #333;
  border-top-left-radius: 4rpx;
}

.user-bubble {
  background: #1A73E8;
  color: #fff;
  border-top-right-radius: 4rpx;
}

/* 翻译 */
.msg-actions {
  margin-top: 12rpx;
}

.translation-toggle {
  font-size: 24rpx;
  color: #1A73E8;
}

.translation {
  margin-top: 8rpx;
  padding-top: 12rpx;
  border-top: 1rpx solid #eee;
  font-size: 24rpx;
  color: #666;
}

/* 打字动画 */
.typing-dots {
  display: flex;
  gap: 8rpx;
  padding: 8rpx 0;
}

.dot {
  width: 12rpx;
  height: 12rpx;
  background: #ccc;
  border-radius: 50%;
  animation: typing 1.4s infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing {
  0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
  30% { opacity: 1; transform: translateY(-6rpx); }
}

/* 输入区域 */
.input-area {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 16rpx 24rpx;
  background: #fff;
  border-top: 1rpx solid #eee;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
}

.voice-btn {
  width: 72rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  border-radius: 50%;
  background: #f0f0f0;
  flex-shrink: 0;
}

.voice-btn.recording {
  background: #FCE4EC;
}

.chat-input {
  flex: 1;
  height: 72rpx;
  background: #f5f5f5;
  border-radius: 36rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
}

.send-btn {
  width: 100rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ccc;
  color: #fff;
  border-radius: 36rpx;
  font-size: 28rpx;
  flex-shrink: 0;
}

.send-btn.active {
  background: #1A73E8;
}
</style>
