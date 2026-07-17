<template>
  <view class="chat-page">
    <!-- 场景信息 -->
    <view class="scenario-info" v-if="scenario">
      <text class="scenario-title">{{ scenario.title }}</text>
      <text class="scenario-country">{{ scenario.countryFlag }} {{ scenario.country }} · {{ scenario.levelText }}</text>
    </view>

    <!-- 对话区域 -->
    <scroll-view scroll-y class="chat-scroll" :scroll-into-view="scrollToId" :scroll-with-animation="true">
      <!-- 系统提示 -->
      <view class="system-msg" id="sys">
        <view class="system-bubble">
          <text>🎭 场景已加载，AI对手已就位。请用英语开始对话！</text>
        </view>
      </view>

      <!-- 消息列表 -->
      <view v-for="(msg, index) in messages" :key="index" :id="'msg-' + index" :class="msg.role === 'user' ? 'msg-user' : 'msg-ai'">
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
      <view class="voice-btn" @tap="toggleVoice" :class="{ recording: isRecording }">
        <text>{{ isRecording ? '🔴' : '🎙️' }}</text>
      </view>
      <input v-model="inputText" class="chat-input" placeholder="用英语输入回复..." :disabled="isRecording" @confirm="sendMessage" confirm-type="send" />
      <view class="send-btn" :class="{ active: inputText.trim() }" @tap="sendMessage">
        <text>发送</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { mockScenarios, getScenarioScript, findReply } from '@/api'

interface ChatMessage {
  role: 'user' | 'ai'
  content: string
  translation?: string
  showTranslation?: boolean
}

const scenarioId = ref('')
const scenario = ref<any>(null)
const messages = ref<ChatMessage[]>([])
const inputText = ref('')
const aiTyping = ref(false)
const scrollToId = ref('')
const isRecording = ref(false)

const recorderManager = uni.getRecorderManager()

onLoad((opts) => {
  scenarioId.value = opts?.id || '1'
  loadScenario()
})

function loadScenario() {
  scenario.value = mockScenarios.find(s => s.id === scenarioId.value) || mockScenarios[0]
  const script = getScenarioScript(scenarioId.value)
  messages.value = [{
    role: 'ai',
    content: script.opener,
    translation: script.openerTranslation,
    showTranslation: false,
  }]
}

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text) return

  messages.value.push({ role: 'user', content: text })
  inputText.value = ''
  await scrollToBottom()

  aiTyping.value = true
  await scrollToBottom()

  // 模拟 AI 思考延迟
  setTimeout(() => {
    aiTyping.value = false
    const result = findReply(scenarioId.value, text)
    messages.value.push({
      role: 'ai',
      content: result.reply,
      translation: result.translation,
      showTranslation: false,
    })
    scrollToBottom()
  }, 800 + Math.random() * 700)
}

async function scrollToBottom() {
  await nextTick()
  scrollToId.value = ''
  setTimeout(() => { scrollToId.value = 'chat-bottom' }, 50)
}

function toggleVoice() {
  if (isRecording.value) {
    recorderManager.stop()
  } else {
    isRecording.value = true
    recorderManager.start({ format: 'mp3', duration: 60000 })
  }
}

recorderManager.onStop(() => {
  isRecording.value = false
  uni.showToast({ title: '语音识别功能开发中', icon: 'none' })
})
</script>

<style scoped>
.chat-page { height: 100vh; display: flex; flex-direction: column; background: #f5f5f5; }
.scenario-info { background: #fff; padding: 16rpx 24rpx; border-bottom: 1rpx solid #eee; }
.scenario-title { font-size: 30rpx; font-weight: 600; color: #333; display: block; }
.scenario-country { font-size: 24rpx; color: #666; }
.chat-scroll { flex: 1; padding: 24rpx; }
.system-msg { text-align: center; margin-bottom: 24rpx; }
.system-bubble { display: inline-block; background: #E8F0FE; color: #1A73E8; font-size: 24rpx; padding: 12rpx 24rpx; border-radius: 16rpx; }
.msg-user { display: flex; justify-content: flex-end; margin-bottom: 24rpx; }
.msg-ai { margin-bottom: 24rpx; }
.msg-user-wrap { display: flex; gap: 12rpx; max-width: 80%; }
.msg-ai-wrap { display: flex; gap: 12rpx; max-width: 80%; }
.avatar { width: 64rpx; height: 64rpx; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32rpx; flex-shrink: 0; }
.bubble { padding: 20rpx 24rpx; border-radius: 20rpx; font-size: 28rpx; line-height: 1.6; }
.ai-bubble { background: #fff; color: #333; border-top-left-radius: 4rpx; }
.user-bubble { background: #1A73E8; color: #fff; border-top-right-radius: 4rpx; }
.msg-actions { margin-top: 12rpx; }
.translation-toggle { font-size: 24rpx; color: #1A73E8; }
.translation { margin-top: 8rpx; padding-top: 12rpx; border-top: 1rpx solid #eee; font-size: 24rpx; color: #666; }
.typing-dots { display: flex; gap: 8rpx; padding: 8rpx 0; }
.dot { width: 12rpx; height: 12rpx; background: #ccc; border-radius: 50%; animation: typing 1.4s infinite; }
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes typing { 0%, 60%, 100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-6rpx); } }
.input-area { display: flex; align-items: center; gap: 16rpx; padding: 16rpx 24rpx; background: #fff; border-top: 1rpx solid #eee; padding-bottom: calc(16rpx + env(safe-area-inset-bottom)); }
.voice-btn { width: 72rpx; height: 72rpx; display: flex; align-items: center; justify-content: center; font-size: 40rpx; border-radius: 50%; background: #f0f0f0; flex-shrink: 0; }
.voice-btn.recording { background: #FCE4EC; }
.chat-input { flex: 1; height: 72rpx; background: #f5f5f5; border-radius: 36rpx; padding: 0 24rpx; font-size: 28rpx; }
.send-btn { width: 100rpx; height: 72rpx; display: flex; align-items: center; justify-content: center; background: #ccc; color: #fff; border-radius: 36rpx; font-size: 28rpx; flex-shrink: 0; }
.send-btn.active { background: #1A73E8; }
</style>
