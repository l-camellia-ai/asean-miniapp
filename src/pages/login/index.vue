<template>
  <view class="login-page">
    <!-- Logo -->
    <view class="logo-section">
      <view class="logo">🌏</view>
      <text class="app-name">智汇南洋</text>
      <text class="app-desc">面向东盟 AI 商务英语实训</text>
    </view>

    <!-- 登录表单 -->
    <view class="form-section">
      <view class="input-group">
        <text class="input-label">手机号</text>
        <input
          v-model="phone"
          type="number"
          maxlength="11"
          placeholder="请输入手机号"
          class="input-field"
        />
      </view>
      <view class="input-group">
        <text class="input-label">密码</text>
        <input
          v-model="password"
          type="text"
          password
          placeholder="请输入密码"
          class="input-field"
        />
      </view>

      <button class="login-btn" :loading="loading" @tap="handleLogin">
        登录
      </button>

      <view class="register-link" @tap="toggleRegister">
        <text>{{ isRegister ? '已有账号？去登录' : '没有账号？立即注册' }}</text>
      </view>
    </view>

    <!-- 微信一键登录 -->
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
        登录即同意
        <text class="agreement-link">《用户协议》</text>
        和
        <text class="agreement-link">《隐私政策》</text>
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/store/user'
import { showToast, showLoading, hideLoading } from '@/utils'

const userStore = useUserStore()

const phone = ref('')
const password = ref('')
const loading = ref(false)
const isRegister = ref(false)

function toggleRegister() {
  isRegister.value = !isRegister.value
}

async function handleLogin() {
  if (!phone.value || phone.value.length !== 11) {
    showToast('请输入正确的手机号')
    return
  }
  if (!password.value || password.value.length < 6) {
    showToast('密码至少6位')
    return
  }

  loading.value = true
  showLoading(isRegister.value ? '注册中...' : '登录中...')

  try {
    // TODO: 对接 Supabase auth
    // 模拟登录成功
    userStore.setLogin('mock_token_' + Date.now(), {
      id: 'user_' + Date.now(),
      name: '同学',
      avatar: '',
      phone: phone.value,
    })

    hideLoading()
    showToast('登录成功', 'success')

    // 跳转首页
    setTimeout(() => {
      uni.switchTab({ url: '/pages/home/index' })
    }, 500)
  } catch (e: any) {
    hideLoading()
    showToast(e.message || '登录失败')
  } finally {
    loading.value = false
  }
}

async function handleWechatLogin() {
  showLoading('微信登录中...')

  try {
    // #ifdef MP-WEIXIN
    const loginRes = await new Promise<UniApp.LoginRes>((resolve, reject) => {
      uni.login({
        provider: 'weixin',
        success: resolve,
        fail: reject,
      })
    })

    // 将 code 发送到后端换取 openid + session_key
    // TODO: 对接后端 wx.login 接口
    console.log('wx login code:', loginRes.code)

    // 模拟登录成功
    userStore.setLogin('wx_token_' + Date.now(), {
      id: 'wx_user_' + Date.now(),
      name: '微信用户',
      avatar: '',
      phone: '',
    })

    hideLoading()
    showToast('登录成功', 'success')

    setTimeout(() => {
      uni.switchTab({ url: '/pages/home/index' })
    }, 500)
    // #endif

    // #ifndef MP-WEIXIN
    hideLoading()
    showToast('请在微信小程序中使用此功能')
    // #endif
  } catch (e: any) {
    hideLoading()
    showToast(e.message || '微信登录失败')
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #fff;
  padding: 0 48rpx;
  box-sizing: border-box;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 120rpx;
  margin-bottom: 80rpx;
}

.logo {
  font-size: 100rpx;
  margin-bottom: 20rpx;
}

.app-name {
  font-size: 44rpx;
  font-weight: 700;
  color: #1A73E8;
}

.app-desc {
  font-size: 26rpx;
  color: #999;
  margin-top: 8rpx;
}

.form-section {
  margin-bottom: 48rpx;
}

.input-group {
  margin-bottom: 32rpx;
}

.input-label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 12rpx;
  font-weight: 500;
}

.input-field {
  width: 100%;
  height: 88rpx;
  background: #F5F5F5;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.login-btn {
  width: 100%;
  height: 88rpx;
  background: #1A73E8;
  color: #fff;
  border: none;
  border-radius: 12rpx;
  font-size: 32rpx;
  font-weight: 600;
  margin-top: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-btn::after {
  border: none;
}

.register-link {
  text-align: center;
  margin-top: 24rpx;
  color: #1A73E8;
  font-size: 28rpx;
}

.divider {
  display: flex;
  align-items: center;
  margin: 32rpx 0;
}

.divider-line {
  flex: 1;
  height: 1rpx;
  background: #E5E5E5;
}

.divider-text {
  padding: 0 24rpx;
  color: #999;
  font-size: 26rpx;
}

.wechat-btn {
  width: 100%;
  height: 88rpx;
  background: #07C160;
  color: #fff;
  border: none;
  border-radius: 12rpx;
  font-size: 30rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
}

.wechat-btn::after {
  border: none;
}

.wechat-icon {
  font-size: 36rpx;
}

.agreement {
  text-align: center;
  margin-top: 48rpx;
}

.agreement-text {
  font-size: 24rpx;
  color: #999;
}

.agreement-link {
  color: #1A73E8;
}
</style>
