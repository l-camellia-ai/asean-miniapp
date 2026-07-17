<template>
  <view class="profile-page">
    <!-- 顶部个人信息 -->
    <view class="profile-header">
      <view class="profile-bg"></view>
      <view class="profile-info">
        <image class="avatar" :src="userAvatar" mode="aspectFill" />
        <text class="user-name">{{ userName }}</text>
        <text class="user-level">LV{{ userLevel }} · {{ levelName }}</text>
        <view class="edit-btn" @tap="editProfile">
          <text>编辑资料</text>
        </view>
      </view>
    </view>

    <!-- 学习数据 -->
    <view class="stats-card">
      <view class="stat-item">
        <text class="stat-num">{{ stats.totalMinutes }}</text>
        <text class="stat-label">总学习时长(分)</text>
      </view>
      <view class="stat-item">
        <text class="stat-num">{{ stats.totalScenarios }}</text>
        <text class="stat-label">完成场景</text>
      </view>
      <view class="stat-item">
        <text class="stat-num">{{ stats.points }}</text>
        <text class="stat-label">积分</text>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item" @tap="goTo('learning-records')">
        <text class="menu-icon">📚</text>
        <text class="menu-name">学习记录</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goTo('favorites')">
        <text class="menu-icon">⭐</text>
        <text class="menu-name">我的收藏</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goTo('achievements')">
        <text class="menu-icon">🏆</text>
        <text class="menu-name">成就徽章</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goTo('wrong-book')">
        <text class="menu-icon">📝</text>
        <text class="menu-name">错题本</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item" @tap="goTo('settings')">
        <text class="menu-icon">⚙️</text>
        <text class="menu-name">设置</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goTo('feedback')">
        <text class="menu-icon">💬</text>
        <text class="menu-name">意见反馈</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goTo('about')">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-name">关于我们</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-btn" @tap="handleLogout" v-if="isLoggedIn">
      <text>退出登录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

const isLoggedIn = computed(() => userStore.isLoggedIn)
const userName = computed(() => userStore.userInfo?.name || '未登录')
const userAvatar = computed(() => userStore.userInfo?.avatar || '/static/images/default-avatar.png')

const userLevel = ref(3)
const levelName = computed(() => {
  const names: Record<number, string> = {
    1: '新手学员',
    2: '初级练习者',
    3: '中级商务人',
    4: '高级谈判专家',
    5: '跨文化大师',
  }
  return names[userLevel.value] || '新手学员'
})

const stats = ref({
  totalMinutes: 128,
  totalScenarios: 5,
  points: 350,
})

function editProfile() {
  // TODO: 跳转编辑资料页
  uni.showToast({ title: '功能开发中', icon: 'none' })
}

function goTo(page: string) {
  uni.showToast({ title: '功能开发中', icon: 'none' })
}

function handleLogout() {
  uni.showModal({
    title: '确认退出',
    content: '退出后需要重新登录',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
        uni.showToast({ title: '已退出', icon: 'success' })
        setTimeout(() => {
          uni.navigateTo({ url: '/pages/login/index' })
        }, 500)
      }
    },
  })
}
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 顶部 */
.profile-header {
  position: relative;
  padding-bottom: 40rpx;
}

.profile-bg {
  height: 300rpx;
  background: linear-gradient(135deg, #1A73E8, #4A90D9);
}

.profile-info {
  position: relative;
  margin-top: -100rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24rpx;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 6rpx solid #fff;
  background: #e0e0e0;
}

.user-name {
  font-size: 36rpx;
  font-weight: 700;
  color: #333;
  margin-top: 16rpx;
}

.user-level {
  font-size: 26rpx;
  color: #1A73E8;
  margin-top: 4rpx;
}

.edit-btn {
  margin-top: 16rpx;
  padding: 8rpx 32rpx;
  border: 1rpx solid #1A73E8;
  border-radius: 24rpx;
  font-size: 24rpx;
  color: #1A73E8;
}

/* 数据卡片 */
.stats-card {
  display: flex;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx 0;
}

.stats-card .stat-item {
  flex: 1;
  text-align: center;
  border-right: 1rpx solid #eee;
}

.stats-card .stat-item:last-child {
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
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}

/* 菜单 */
.menu-section {
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-name {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #ccc;
}

/* 退出 */
.logout-btn {
  margin: 48rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
  text-align: center;
  color: #EA4335;
  font-size: 28rpx;
}
</style>
