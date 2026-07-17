<template>
  <view class="learning-map-page">
    <!-- 能力雷达图 -->
    <view class="radar-section card">
      <text class="section-title">六维能力评估</text>
      <view class="radar-wrap">
        <canvas
          canvas-id="radarChart"
          id="radarChart"
          class="radar-canvas"
          :style="{ width: canvasSize + 'px', height: canvasSize + 'px' }"
        />
      </view>
      <view class="ability-labels">
        <view class="ability-item" v-for="(item, i) in abilities" :key="i">
          <view class="ability-dot" :style="{ background: item.color }"></view>
          <text class="ability-name">{{ item.name }}</text>
          <text class="ability-score">{{ item.score }}</text>
        </view>
      </view>
    </view>

    <!-- 学习进度 -->
    <view class="progress-section card">
      <text class="section-title">学习进度</text>
      <view class="progress-list">
        <view class="progress-item" v-for="(item, i) in progressItems" :key="i">
          <view class="progress-header">
            <text class="progress-name">{{ item.icon }} {{ item.name }}</text>
            <text class="progress-pct">{{ item.percent }}%</text>
          </view>
          <view class="progress-bar-bg">
            <view class="progress-bar-fill" :style="{ width: item.percent + '%', background: item.color }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 学习日历 -->
    <view class="calendar-section card">
      <text class="section-title">学习日历</text>
      <view class="week-header">
        <text class="week-day" v-for="d in ['一','二','三','四','五','六','日']" :key="d">{{ d }}</text>
      </view>
      <view class="calendar-grid">
        <view
          class="calendar-day"
          v-for="(day, i) in calendarDays"
          :key="i"
          :class="{ active: day.learned, today: day.isToday, empty: !day.date }"
        >
          <text v-if="day.date">{{ day.date }}</text>
          <view class="learned-dot" v-if="day.learned"></view>
        </view>
      </view>
      <view class="calendar-summary">
        <text>本月学习 {{ learnedDays }} 天 · 连续 {{ streak }} 天 🔥</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const canvasSize = ref(280)

// 六维能力数据
const abilities = ref([
  { name: '语言准确性', score: 72, color: '#1A73E8' },
  { name: '文化适配性', score: 58, color: '#34A853' },
  { name: '商务策略', score: 65, color: '#FBBC04' },
  { name: '谈判技巧', score: 45, color: '#EA4335' },
  { name: '沟通效率', score: 80, color: '#9C27B0' },
  { name: '跨文化意识', score: 55, color: '#FF9800' },
])

// 学习进度
const progressItems = ref([
  { name: '商务谈判', icon: '🤝', percent: 60, color: '#1A73E8' },
  { name: '电话沟通', icon: '📞', percent: 40, color: '#34A853' },
  { name: '跨境电商', icon: '🌏', percent: 25, color: '#FBBC04' },
  { name: '会议表达', icon: '💼', percent: 35, color: '#9C27B0' },
])

// 日历数据
const learnedDays = ref(12)
const streak = ref(3)

const calendarDays = ref<any[]>([])

function generateCalendar() {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const today = now.getDate()

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days: any[] = []

  // 空白天数（周一为起始）
  const offset = firstDay === 0 ? 6 : firstDay - 1
  for (let i = 0; i < offset; i++) {
    days.push({ date: 0, learned: false, isToday: false })
  }

  // 学习记录（模拟）
  const learnedSet = new Set([1, 2, 3, 5, 6, 8, 9, 10, 12, 14, 15, 16])

  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      date: d,
      learned: d <= today && learnedSet.has(d),
      isToday: d === today,
    })
  }

  calendarDays.value = days
}

// 绘制雷达图
function drawRadarChart() {
  const ctx = uni.createCanvasContext('radarChart')
  const size = canvasSize.value
  const center = size / 2
  const radius = size / 2 - 40
  const data = abilities.value
  const n = data.length

  // 清空
  ctx.clearRect(0, 0, size, size)

  // 绘制背景网格（5层）
  for (let layer = 5; layer >= 1; layer--) {
    const r = (radius / 5) * layer
    ctx.beginPath()
    for (let i = 0; i <= n; i++) {
      const angle = (Math.PI * 2 / n) * i - Math.PI / 2
      const x = center + r * Math.cos(angle)
      const y = center + r * Math.sin(angle)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.setStrokeStyle(layer === 5 ? '#ddd' : '#eee')
    ctx.setLineWidth(1)
    ctx.stroke()
  }

  // 绘制轴线
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2
    ctx.beginPath()
    ctx.moveTo(center, center)
    ctx.lineTo(center + radius * Math.cos(angle), center + radius * Math.sin(angle))
    ctx.setStrokeStyle('#ddd')
    ctx.setLineWidth(1)
    ctx.stroke()
  }

  // 绘制数据区域
  ctx.beginPath()
  for (let i = 0; i <= n; i++) {
    const idx = i % n
    const angle = (Math.PI * 2 / n) * idx - Math.PI / 2
    const r = (data[idx].score / 100) * radius
    const x = center + r * Math.cos(angle)
    const y = center + r * Math.sin(angle)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.setFillStyle('rgba(26, 115, 232, 0.2)')
  ctx.fill()
  ctx.setStrokeStyle('#1A73E8')
  ctx.setLineWidth(2)
  ctx.stroke()

  // 绘制数据点
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2
    const r = (data[i].score / 100) * radius
    const x = center + r * Math.cos(angle)
    const y = center + r * Math.sin(angle)
    ctx.beginPath()
    ctx.arc(x, y, 4, 0, Math.PI * 2)
    ctx.setFillStyle('#1A73E8')
    ctx.fill()
  }

  ctx.draw()
}

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  canvasSize.value = Math.min(sysInfo.windowWidth - 80, 300)
  generateCalendar()
  setTimeout(drawRadarChart, 100)
})
</script>

<style scoped>
.learning-map-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 24rpx;
}

.card {
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
  display: block;
}

/* 雷达图 */
.radar-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 24rpx;
}

.radar-canvas {
  display: block;
}

.ability-labels {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.ability-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  width: calc(50% - 8rpx);
}

.ability-dot {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
}

.ability-name {
  font-size: 24rpx;
  color: #666;
  flex: 1;
}

.ability-score {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
}

/* 进度 */
.progress-item {
  margin-bottom: 24rpx;
}

.progress-item:last-child {
  margin-bottom: 0;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8rpx;
}

.progress-name {
  font-size: 28rpx;
  color: #333;
}

.progress-pct {
  font-size: 26rpx;
  color: #666;
  font-weight: 500;
}

.progress-bar-bg {
  height: 16rpx;
  background: #f0f0f0;
  border-radius: 8rpx;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 8rpx;
  transition: width 0.3s;
}

/* 日历 */
.week-header {
  display: flex;
  margin-bottom: 16rpx;
}

.week-day {
  flex: 1;
  text-align: center;
  font-size: 24rpx;
  color: #999;
}

.calendar-grid {
  display: flex;
  flex-wrap: wrap;
}

.calendar-day {
  width: calc(100% / 7);
  height: 72rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  color: #333;
  position: relative;
}

.calendar-day.empty {
  visibility: hidden;
}

.calendar-day.today {
  color: #1A73E8;
  font-weight: 700;
}

.calendar-day.active {
  color: #fff;
  background: #1A73E8;
  border-radius: 50%;
}

.calendar-day.active text {
  color: #fff;
}

.learned-dot {
  width: 8rpx;
  height: 8rpx;
  background: #34A853;
  border-radius: 50%;
  margin-top: 2rpx;
}

.calendar-day.active .learned-dot {
  background: #fff;
}

.calendar-summary {
  text-align: center;
  margin-top: 20rpx;
  font-size: 26rpx;
  color: #666;
}
</style>
