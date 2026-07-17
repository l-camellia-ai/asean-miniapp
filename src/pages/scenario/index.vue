<template>
  <view class="scenario-page">
    <!-- 分类标签 -->
    <scroll-view scroll-x class="category-scroll">
      <view class="category-list">
        <view v-for="cat in categories" :key="cat.id" class="category-tag" :class="{ active: activeCategory === cat.id }" @tap="activeCategory = cat.id">
          {{ cat.icon }} {{ cat.name }}
        </view>
      </view>
    </scroll-view>

    <!-- 国家筛选 -->
    <scroll-view scroll-x class="country-scroll">
      <view class="country-list">
        <view v-for="c in countries" :key="c.id" class="country-tag" :class="{ active: activeCountry === c.id }" @tap="activeCountry = c.id">
          {{ c.flag }} {{ c.name }}
        </view>
      </view>
    </scroll-view>

    <!-- 场景列表 -->
    <scroll-view scroll-y class="scenario-list">
      <view class="scenario-card" v-for="item in filtered" :key="item.id" @tap="goToChat(item.id)">
        <view class="scenario-header">
          <text class="scenario-country">{{ item.countryFlag }} {{ item.country }}</text>
          <text class="scenario-level" :class="item.level">{{ item.levelText }}</text>
        </view>
        <text class="scenario-title">{{ item.title }}</text>
        <text class="scenario-desc">{{ item.description }}</text>
        <view class="scenario-footer">
          <text class="scenario-duration">⏱ {{ item.duration }}分钟</text>
          <text class="scenario-plays">{{ item.plays }}人练习过</text>
        </view>
      </view>
      <view class="empty-state" v-if="filtered.length === 0">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无匹配的场景</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { mockScenarios } from '@/api'

const activeCategory = ref('all')
const activeCountry = ref('all')

onLoad((opts) => {
  if (opts?.type) activeCategory.value = opts.type
})

const categories = [
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'negotiation', name: '商务谈判', icon: '🤝' },
  { id: 'meeting', name: '会议沟通', icon: '💼' },
  { id: 'phone', name: '电话工坊', icon: '📞' },
  { id: 'crossborder', name: '跨境电商', icon: '🌏' },
  { id: 'reception', name: '展会接待', icon: '🎪' },
]

const countries = [
  { id: 'all', name: '全部', flag: '🌍' },
  { id: '越南', name: '越南', flag: '🇻🇳' },
  { id: '泰国', name: '泰国', flag: '🇹🇭' },
  { id: '印尼', name: '印尼', flag: '🇮🇩' },
  { id: '新加坡', name: '新加坡', flag: '🇸🇬' },
  { id: '马来西亚', name: '马来西亚', flag: '🇲🇾' },
  { id: '菲律宾', name: '菲律宾', flag: '🇵🇭' },
]

const filtered = computed(() => {
  return mockScenarios.filter(s => {
    const cat = activeCategory.value === 'all' || s.category === activeCategory.value
    const country = activeCountry.value === 'all' || s.country === activeCountry.value
    return cat && country
  })
})

function goToChat(id: string) {
  uni.navigateTo({ url: `/pages/scenario/chat/index?id=${id}` })
}
</script>

<style scoped>
.scenario-page { min-height: 100vh; background: #f5f5f5; display: flex; flex-direction: column; }
.category-scroll { background: #fff; padding: 20rpx 0; white-space: nowrap; }
.category-list { display: inline-flex; gap: 16rpx; padding: 0 24rpx; }
.category-tag { display: inline-block; padding: 12rpx 28rpx; background: #f0f0f0; border-radius: 32rpx; font-size: 26rpx; color: #666; white-space: nowrap; }
.category-tag.active { background: #E8F0FE; color: #1A73E8; font-weight: 600; }
.country-scroll { background: #fff; padding: 16rpx 0; border-top: 1rpx solid #f0f0f0; white-space: nowrap; }
.country-list { display: inline-flex; gap: 12rpx; padding: 0 24rpx; }
.country-tag { display: inline-block; padding: 8rpx 20rpx; background: #f5f5f5; border-radius: 24rpx; font-size: 24rpx; color: #666; white-space: nowrap; }
.country-tag.active { background: #1A73E8; color: #fff; }
.scenario-list { flex: 1; padding: 24rpx; }
.scenario-card { background: #fff; border-radius: 16rpx; padding: 28rpx; margin-bottom: 20rpx; }
.scenario-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.scenario-country { font-size: 24rpx; color: #666; }
.scenario-level { font-size: 22rpx; padding: 4rpx 16rpx; border-radius: 8rpx; }
.scenario-level.beginner { background: #E8F5E9; color: #34A853; }
.scenario-level.intermediate { background: #FFF3E0; color: #FBBC04; }
.scenario-level.advanced { background: #FCE4EC; color: #EA4335; }
.scenario-title { display: block; font-size: 32rpx; font-weight: 600; color: #333; margin-bottom: 8rpx; }
.scenario-desc { display: block; font-size: 26rpx; color: #666; margin-bottom: 16rpx; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.scenario-footer { display: flex; justify-content: space-between; }
.scenario-duration, .scenario-plays { font-size: 24rpx; color: #999; }
.empty-state { text-align: center; padding: 100rpx 0; }
.empty-icon { font-size: 80rpx; display: block; margin-bottom: 16rpx; }
.empty-text { font-size: 28rpx; color: #999; }
</style>
