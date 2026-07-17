<template>
  <view class="challenge-page">
    <!-- 头部 -->
    <view class="challenge-header">
      <text class="challenge-day">第 {{ currentDay }} 天</text>
      <text class="challenge-streak">🔥 连续 {{ streak }} 天</text>
    </view>

    <!-- 进度 -->
    <view class="progress-section">
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
      <view class="progress-bar-bg">
        <view class="progress-bar-fill" :style="{ width: ((currentIndex + 1) / questions.length * 100) + '%' }"></view>
      </view>
    </view>

    <!-- 题目 -->
    <view class="question-card" v-if="!finished">
      <view class="question-type">{{ current.type }}</view>
      <text class="question-text">{{ current.question }}</text>

      <view
        class="option-item"
        v-for="(opt, i) in current.options"
        :key="i"
        :class="{ selected: selected === i, correct: showAnswer && i === current.answer, wrong: showAnswer && selected === i && i !== current.answer }"
        @tap="selectOption(i)"
      >
        <view class="option-letter">{{ ['A','B','C','D'][i] }}</view>
        <text class="option-text">{{ opt }}</text>
      </view>

      <view class="explanation" v-if="showAnswer">
        <text class="explanation-title">💡 解析</text>
        <text class="explanation-text">{{ current.explanation }}</text>
      </view>

      <view class="next-btn-wrap" v-if="showAnswer">
        <view class="next-btn" @tap="nextQuestion">
          {{ currentIndex < questions.length - 1 ? '下一题' : '查看结果' }}
        </view>
      </view>
    </view>

    <!-- 结果 -->
    <view class="result-card" v-if="finished">
      <view class="result-icon">🎉</view>
      <text class="result-title">今日挑战完成！</text>
      <text class="result-score">答对 {{ correctCount }} / {{ questions.length }} 题</text>
      <text class="result-points">获得 {{ correctCount * 10 }} 积分</text>

      <view class="result-stats">
        <view class="result-stat">
          <text class="stat-num">{{ correctCount }}</text>
          <text class="stat-label">正确</text>
        </view>
        <view class="result-stat">
          <text class="stat-num">{{ questions.length - correctCount }}</text>
          <text class="stat-label">错误</text>
        </view>
        <view class="result-stat">
          <text class="stat-num">{{ Math.round(correctCount / questions.length * 100) }}%</text>
          <text class="stat-label">正确率</text>
        </view>
      </view>

      <view class="result-actions">
        <view class="result-btn secondary" @tap="uni.switchTab({ url: '/pages/home/index' })">返回首页</view>
        <view class="result-btn primary" @tap="uni.switchTab({ url: '/pages/learning-map/index' })">查看学习地图</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { mockQuestions } from '@/api'

const currentDay = ref(15)
const streak = ref(3)
const currentIndex = ref(0)
const selected = ref(-1)
const showAnswer = ref(false)
const correctCount = ref(0)
const finished = ref(false)

const questions = mockQuestions.default
const current = computed(() => questions[currentIndex.value])

function selectOption(i: number) {
  if (showAnswer.value) return
  selected.value = i
  showAnswer.value = true
  if (i === current.value.answer) correctCount.value++
}

function nextQuestion() {
  if (currentIndex.value < questions.length - 1) {
    currentIndex.value++
    selected.value = -1
    showAnswer.value = false
  } else {
    finished.value = true
  }
}
</script>

<style scoped>
.challenge-page { min-height: 100vh; background: #f5f5f5; padding: 24rpx; }
.challenge-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24rpx; }
.challenge-day { font-size: 36rpx; font-weight: 700; color: #1A73E8; }
.challenge-streak { font-size: 28rpx; color: #EA4335; }
.progress-section { margin-bottom: 24rpx; }
.progress-text { font-size: 24rpx; color: #666; margin-bottom: 8rpx; display: block; }
.progress-bar-bg { height: 12rpx; background: #e0e0e0; border-radius: 6rpx; overflow: hidden; }
.progress-bar-fill { height: 100%; background: #1A73E8; border-radius: 6rpx; transition: width 0.3s; }
.question-card { background: #fff; border-radius: 20rpx; padding: 36rpx; }
.question-type { display: inline-block; font-size: 22rpx; color: #1A73E8; background: #E8F0FE; padding: 6rpx 20rpx; border-radius: 8rpx; margin-bottom: 20rpx; }
.question-text { display: block; font-size: 32rpx; font-weight: 600; color: #333; line-height: 1.6; margin-bottom: 32rpx; }
.option-item { display: flex; align-items: flex-start; gap: 16rpx; padding: 24rpx; background: #f8f8f8; border-radius: 12rpx; margin-bottom: 16rpx; border: 2rpx solid transparent; transition: all 0.2s; }
.option-item.selected { border-color: #1A73E8; background: #E8F0FE; }
.option-item.correct { border-color: #34A853; background: #E8F5E9; }
.option-item.wrong { border-color: #EA4335; background: #FCE4EC; }
.option-letter { width: 48rpx; height: 48rpx; border-radius: 50%; background: #e0e0e0; display: flex; align-items: center; justify-content: center; font-size: 24rpx; font-weight: 600; color: #666; flex-shrink: 0; }
.option-item.selected .option-letter { background: #1A73E8; color: #fff; }
.option-item.correct .option-letter { background: #34A853; color: #fff; }
.option-item.wrong .option-letter { background: #EA4335; color: #fff; }
.option-text { font-size: 28rpx; color: #333; line-height: 1.5; flex: 1; }
.explanation { background: #FFFDE7; border-radius: 12rpx; padding: 24rpx; margin-top: 24rpx; }
.explanation-title { display: block; font-size: 26rpx; font-weight: 600; color: #333; margin-bottom: 8rpx; }
.explanation-text { font-size: 26rpx; color: #666; line-height: 1.6; }
.next-btn-wrap { margin-top: 32rpx; display: flex; justify-content: center; }
.next-btn { background: #1A73E8; color: #fff; padding: 20rpx 80rpx; border-radius: 40rpx; font-size: 30rpx; font-weight: 600; }
.result-card { background: #fff; border-radius: 20rpx; padding: 48rpx 36rpx; text-align: center; }
.result-icon { font-size: 80rpx; margin-bottom: 16rpx; }
.result-title { display: block; font-size: 36rpx; font-weight: 700; color: #333; margin-bottom: 8rpx; }
.result-score { display: block; font-size: 30rpx; color: #1A73E8; margin-bottom: 8rpx; }
.result-points { display: block; font-size: 28rpx; color: #34A853; font-weight: 600; margin-bottom: 32rpx; }
.result-stats { display: flex; justify-content: center; gap: 48rpx; margin-bottom: 40rpx; }
.result-stat { text-align: center; }
.stat-num { display: block; font-size: 40rpx; font-weight: 700; color: #333; }
.stat-label { font-size: 24rpx; color: #999; }
.result-actions { display: flex; gap: 20rpx; }
.result-btn { flex: 1; padding: 20rpx; border-radius: 12rpx; font-size: 28rpx; font-weight: 600; text-align: center; }
.result-btn.primary { background: #1A73E8; color: #fff; }
.result-btn.secondary { background: #f0f0f0; color: #333; }
</style>
