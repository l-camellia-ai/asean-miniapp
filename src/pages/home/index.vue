<template>
  <view class="home-page">
    <!-- 自定义导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <text class="nav-title">智汇南洋</text>
        <text class="nav-subtitle">AI 商务英语实训</text>
      </view>
    </view>

    <!-- 主内容 -->
    <scroll-view scroll-y class="main-scroll" :style="{ paddingTop: navHeight + 'px' }">
      <!-- 欢迎卡片 -->
      <view class="welcome-card">
        <view class="welcome-text">
          <text class="welcome-greeting">{{ greeting }}，{{ userName }}</text>
          <text class="welcome-tip">今天也要加油练习哦 💪</text>
        </view>
        <image class="welcome-avatar" :src="userAvatar" mode="aspectFill" />
      </view>

      <!-- 学习数据概览 -->
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-num">{{ stats.totalMinutes }}</text>
          <text class="stat-label">学习分钟</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ stats.scenarios }}</text>
          <text class="stat-label">完成场景</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ stats.streak }}</text>
          <text class="stat-label">连续天数</text>
        </view>
      </view>

      <!-- 功能入口 -->
      <view class="section">
        <text class="section-title">开始练习</text>
        <view class="feature-grid">
          <view class="feature-item" @tap="goToScenario('negotiation')">
            <view class="feature-icon" style="background: #E8F5E9;">🤝</view>
            <text class="feature-name">商务谈判</text>
            <text class="feature-desc">模拟真实谈判</text>
          </view>
          <view class="feature-item" @tap="goToScenario('meeting')">
            <view class="feature-icon" style="background: #E3F2FD;">📋</view>
            <text class="feature-name">会议沟通</text>
            <text class="feature-desc">高效表达观点</text>
          </view>
          <view class="feature-item" @tap="goToScenario('phone')">
            <view class="feature-icon" style="background: #FFF3E0;">📞</view>
            <text class="feature-name">电话工坊</text>
            <text class="feature-desc">听力应答训练</text>
          </view>
          <view class="feature-item" @tap="goToScenario('crossborder')">
            <view class="feature-icon" style="background: #FCE4EC;">🌏</view>
            <text class="feature-name">跨境电商</text>
            <text class="feature-desc">行业术语实战</text>
          </view>
        </view>
      </view>

      <!-- 今日挑战 -->
      <view class="section">
        <view class="section-header">
          <text class="section-title">今日挑战</text>
          <text class="section-more" @tap="goToChallenge">查看全部 ></text>
        </view>
        <view class="challenge-card" v-if="todayChallenge" @tap="goToChallenge">
          <view class="challenge-badge">🏆 每日挑战</view>
          <text class="challenge-title">{{ todayChallenge.title }}</text>
          <text class="challenge-desc">{{ todayChallenge.description }}</text>
          <view class="challenge-footer">
            <text class="challenge-pts">+{{ todayChallenge.points }} 积分</text>
            <view class="challenge-btn">开始挑战</view>
          </view>
        </view>
        <view class="challenge-empty" v-else>
          <text>今日挑战已全部完成 ✅</text>
        </view>
      </view>

      <!-- 推荐场景 -->
      <view class="section">
        <text class="section-title">推荐场景</text>
        <scroll-view scroll-x class="recommend-scroll">
          <view class="recommend-list">
            <view
              class="recommend-card"
              v-for="item in recommendScenarios"
              :key="item.id"
              @tap="goToChat(item.id)"
            >
              <view class="recommend-tag">{{ item.country }}</view>
              <text class="recommend-title">{{ item.title }}</text>
              <text class="recommend-level">{{ item.level }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <view class="bottom-space"></view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'
import { formatDate } from '@/utils'

const userStore = useUserStore()

// 系统信息
const statusBarHeight = ref(0)
const navHeight = ref(0)

// 用户信息
const userName = computed(() => userStore.userInfo?.name || '同学')
const userAvatar = computed(() => userStore.userInfo?.avatar || '/static/images/default-avatar.png')

// 问候语
const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 12) return '早上好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

// 学习数据
const stats = ref({
  totalMinutes: 0,
  scenarios: 0,
  streak: 0,
})

// 今日挑战
const todayChallenge = ref({
  title: '越南商务电话：询价谈判',
  description: '完成一段越南口音的电话询价对话，练习报价和议价表达',
  points: 50,
})

// 推荐场景
const recommendScenarios = ref([
  { id: '1', title: '越南工厂询价', country: '🇻🇳 越南', level: '初级' },
  { id: '2', title: '泰国展会接待', country: '🇹🇭 泰国', level: '中级' },
  { id: '3', title: '印尼供应商谈判', country: '🇮🇩 印尼', level: '高级' },
  { id: '4', title: '新加坡客户会议', country: '🇸🇬 新加坡', level: '中级' },
  { id: '5', title: '菲律宾售后沟通', country: '🇵🇭 菲律宾', level: '初级' },
])

// 页面跳转
function goToScenario(type: string) {
  uni.navigateTo({ url: `/pages/scenario/index?type=${type}` })
}

function goToChallenge() {
  uni.navigateTo({ url: '/pages/daily-challenge/index' })
}

function goToChat(id: string) {
  uni.navigateTo({ url: `/pages/scenario/chat/index?id=${id}` })
}

// 获取系统信息
onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  statusBarHeight.value = sysInfo.statusBarHeight || 0
  navHeight.value = statusBarHeight.value + 44
})

onShow(() => {
  // TODO: 从后端获取学习数据
  stats.value = {
    totalMinutes: 128,
    scenarios: 5,
    streak: 3,
  }
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: linear-gradient(135deg, #1A73E8, #4A90D9);
}

.nav-content {
  height: 44px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.nav-title {
  color: #fff;
  font-size: 36rpx;
  font-weight: 700;
}

.nav-subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 22rpx;
}

.main-scroll {
  height: 100vh;
}

/* 欢迎卡片 */
.welcome-card {
  margin: 24rpx;
  padding: 32rpx;
  background: linear-gradient(135deg, #1A73E8, #4A90D9);
  border-radius: 20rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome-greeting {
  color: #fff;
  font-size: 36rpx;
  font-weight: 600;
  display: block;
  margin-bottom: 8rpx;
}

.welcome-tip {
  color: rgba(255, 255, 255, 0.8);
  font-size: 26rpx;
}

.welcome-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.5);
}

/* 统计行 */
.stats-row {
  display: flex;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx 0;
}

.stat-item {
  flex: 1;
  text-align: center;
  border-right: 1rpx solid #eee;
}

.stat-item:last-child {
  border-right: none;
}

.stat-num {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #1A73E8;
}

.stat-label {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-top: 4rpx;
}

/* Section */
.section {
  margin: 0 24rpx 32rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.section-more {
  font-size: 24rpx;
  color: #1A73E8;
  margin-bottom: 20rpx;
}

/* 功能网格 */
.feature-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.feature-item {
  width: calc(50% - 10rpx);
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
  box-sizing: border-box;
}

.feature-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  margin-bottom: 16rpx;
}

.feature-name {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 4rpx;
}

.feature-desc {
  display: block;
  font-size: 24rpx;
  color: #999;
}

/* 今日挑战 */
.challenge-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
}

.challenge-badge {
  font-size: 24rpx;
  color: #FBBC04;
  margin-bottom: 12rpx;
}

.challenge-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.challenge-desc {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.challenge-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.challenge-pts {
  font-size: 26rpx;
  color: #34A853;
  font-weight: 600;
}

.challenge-btn {
  background: #1A73E8;
  color: #fff;
  font-size: 24rpx;
  padding: 10rpx 28rpx;
  border-radius: 20rpx;
}

.challenge-empty {
  background: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  text-align: center;
  color: #999;
}

/* 推荐场景 */
.recommend-scroll {
  white-space: nowrap;
}

.recommend-list {
  display: inline-flex;
  gap: 20rpx;
  padding-bottom: 8rpx;
}

.recommend-card {
  display: inline-block;
  width: 280rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  white-space: normal;
  vertical-align: top;
}

.recommend-tag {
  font-size: 22rpx;
  margin-bottom: 12rpx;
}

.recommend-title {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.recommend-level {
  font-size: 22rpx;
  color: #1A73E8;
  background: #E8F0FE;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
}

.bottom-space {
  height: 40rpx;
}
</style>
