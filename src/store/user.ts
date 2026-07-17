import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface UserInfo {
  id: string
  name: string
  avatar: string
  phone: string
}

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const userInfo = ref<UserInfo | null>(null)
  const isLoggedIn = computed(() => !!token.value)

  // 恢复登录状态（从本地存储）
  function restoreLogin() {
    const savedToken = uni.getStorageSync('access_token')
    const savedUser = uni.getStorageSync('user_info')
    if (savedToken) {
      token.value = savedToken
    }
    if (savedUser) {
      try {
        userInfo.value = JSON.parse(savedUser)
      } catch (e) {
        userInfo.value = null
      }
    }
  }

  // 保存登录信息
  function setLogin(accessToken: string, user: UserInfo) {
    token.value = accessToken
    userInfo.value = user
    uni.setStorageSync('access_token', accessToken)
    uni.setStorageSync('user_info', JSON.stringify(user))
  }

  // 退出登录
  function logout() {
    token.value = ''
    userInfo.value = null
    uni.removeStorageSync('access_token')
    uni.removeStorageSync('user_info')
  }

  // 检查登录，未登录则跳转
  function checkLogin(): boolean {
    if (!isLoggedIn.value) {
      uni.navigateTo({ url: '/pages/login/index' })
      return false
    }
    return true
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    restoreLogin,
    setLogin,
    logout,
    checkLogin,
  }
})
