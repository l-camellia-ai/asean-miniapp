<template>
  <view class="login-page">
    <view class="logo-section">
      <view class="logo">🌏</view>
      <text class="app-name">智汇南洋</text>
      <text class="app-desc">面向东盟 AI 商务英语实训</text>
    </view>

    <view class="form-section">
      <view class="input-group">
        <text class="input-label">手机号</text>
        <input v-model="phone" type="number" maxlength="11" placeholder="请输入手机号" class="input-field" />
      </view>
      <view class="input-group">
        <text class="input-label">密码</text>
        <input v-model="password" type="text" password placeholder="请输入密码" class="input-field" />
      </view>
      <button class="login-btn" :loading="loading" @tap="handleLogin">{{ isRegister ? '注册并登录' : '登录' }}</button>
      <view class="register-link" @tap="isRegister = !isRegister">
        <text>{{ isRegister ? '已有账号？去登录' : '没有账号？立即注册' }}</text>
      </view>
    </view>

    <view class="divider">
      <view class="divider-line"></view>
      <text class="divider-text">或</text>
      <view class="divider-line"></view>
    </view>

    <button class="wechat-btn" @tap="handleWechatLogin">
      <text class="wechat-icon">💬</text>
      <text>微信一键登录</text>
    </button>

    <view class="agreement">
      <text class="agreement-text">
        登录即同意 <text class="agreement-link">《用户协议》</text> 和 <text class="agreement-link">《隐私政策》</text>
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/store/user'
import { mockLogin, mockWechatLogin } from '@/api'

const userStore = useUserStore()
const phone = ref('')
const password = ref('')
const loading = ref(false)
const isRegister = ref(false)

function handleLogin() {
  if (!phone.value || phone.value.length !== 11) {
    uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
    return
  }
  if (!password.value || password.value.length < 6) {
    uni.showToast({ title: '密码至少6位', icon: 'none' })
    return
  }

  loading.value = true
  uni.showLoading({ title: isRegister.value ? '注册中...' : '登录中...' })

  setTimeout(() => {
    const res = mockLogin(phone.value, password.value)
    userStore.setLogin(res.token, res.user)
    uni.hideLoading()
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => uni.switchTab({ url: '/pages/home/index' }), 500)
    loading.value = false
  }, 800)
}

function handleWechatLogin() {
  uni.showLoading({ title: '微信登录中...' })
  setTimeout(() => {
    const res = mockWechatLogin()
    userStore.setLogin(res.token, res.user)
    uni.hideLoading()
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => uni.switchTab({ url: '/pages/home/index' }), 500)
  }, 600)
}
</script>

<style scoped>
.login-page { min-height: 100vh; background: #fff; padding: 0 48rpx; box-sizing: border-box; }
.logo-section { display: flex; flex-direction: column; align-items: center; padding-top: 120rpx; margin-bottom: 80rpx; }
.logo { font-size: 100rpx; margin-bottom: 20rpx; }
.app-name { font-size: 44rpx; font-weight: 700; color: #1A73E8; }
.app-desc { font-size: 26rpx; color: #999; margin-top: 8rpx; }
.form-section { margin-bottom: 48rpx; }
.input-group { margin-bottom: 32rpx; }
.input-label { display: block; font-size: 28rpx; color: #333; margin-bottom: 12rpx; font-weight: 500; }
.input-field { width: 100%; height: 88rpx; background: #F5F5F5; border-radius: 12rpx; padding: 0 24rpx; font-size: 28rpx; box-sizing: border-box; }
.login-btn { width: 100%; height: 88rpx; background: #1A73E8; color: #fff; border: none; border-radius: 12rpx; font-size: 32rpx; font-weight: 600; margin-top: 16rpx; display: flex; align-items: center; justify-content: center; }
.login-btn::after { border: none; }
.register-link { text-align: center; margin-top: 24rpx; color: #1A73E8; font-size: 28rpx; }
.divider { display: flex; align-items: center; margin: 32rpx 0; }
.divider-line { flex: 1; height: 1rpx; background: #E5E5E5; }
.divider-text { padding: 0 24rpx; color: #999; font-size: 26rpx; }
.wechat-btn { width: 100%; height: 88rpx; background: #07C160; color: #fff; border: none; border-radius: 12rpx; font-size: 30rpx; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 12rpx; }
.wechat-btn::after { border: none; }
.wechat-icon { font-size: 36rpx; }
.agreement { text-align: center; margin-top: 48rpx; }
.agreement-text { font-size: 24rpx; color: #999; }
.agreement-link { color: #1A73E8; }
</style>
