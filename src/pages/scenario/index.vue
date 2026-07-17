<template>
  <view class="scenario-page">
    <!-- 分类标签 -->
    <scroll-view scroll-x class="category-scroll">
      <view class="category-list">
        <view
          v-for="cat in categories"
          :key="cat.id"
          class="category-tag"
          :class="{ active: activeCategory === cat.id }"
          @tap="activeCategory = cat.id"
        >
          {{ cat.icon }} {{ cat.name }}
        </view>
      </view>
    </scroll-view>

    <!-- 国家筛选 -->
    <scroll-view scroll-x class="country-scroll">
      <view class="country-list">
        <view
          v-for="c in countries"
          :key="c.id"
          class="country-tag"
          :class="{ active: activeCountry === c.id }"
          @tap="activeCountry = c.id"
        >
          {{ c.flag }} {{ c.name }}
        </view>
      </view>
    </scroll-view>

    <!-- 场景列表 -->
    <scroll-view scroll-y class="scenario-list">
      <view
        class="scenario-card"
        v-for="item in filteredScenarios"
        :key="item.id"
        @tap="goToChat(item.id)"
      >
        <view class="scenario-header">
          <text class="scenario-country">{{ item.countryFlag }} {{ item.country }}</text>
          <text class="scenario-level" :class="item.level">{{ item.levelText }}</text>
        </view>
        <text class="scenario-title">{{ item.title }}</text>
        <text class="scenario-desc ellipsis-2">{{ item.description }}</text>
        <view class="scenario-footer">
          <text class="scenario-duration">⏱ {{ item.duration }}分钟</text>
          <text class="scenario-plays">{{ item.plays }}人练习过</text>
        </view>
      </view>

      <view class="empty-state" v-if="filteredScenarios.length === 0">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无匹配的场景</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeCategory = ref('all')
const activeCountry = ref('all')

const categories = ref([
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'negotiation', name: '商务谈判', icon: '🤝' },
  { id: 'meeting', name: '会议沟通', icon: '💼' },
  { id: 'phone', name: '电话工坊', icon: '📞' },
  { id: 'crossborder', name: '跨境电商', icon: '🌏' },
  { id: 'reception', name: '展会接待', icon: '🎪' },
])

const countries = ref([
  { id: 'all', name: '全部', flag: '🌍' },
  { id: 'vietnam', name: '越南', flag: '🇻🇳' },
  { id: 'thailand', name: '泰国', flag: '🇹🇭' },
  { id: 'indonesia', name: '印尼', flag: '🇮🇩' },
  { id: 'singapore', name: '新加坡', flag: '🇸🇬' },
  { id: 'malaysia', name: '马来西亚', flag: '🇲🇾' },
  { id: 'philippines', name: '菲律宾', flag: '🇵🇭' },
])

// 模拟场景数据
const scenarios = ref([
  { id: '1', title: '越南工厂询价', description: '与越南供应商进行产品询价对话，练习价格谈判和交期确认', country: '越南', countryFlag: '🇻🇳', category: 'negotiation', level: 'beginner', levelText: '初级', duration: 10, plays: 328 },
  { id: '2', title: '泰国展会产品介绍', description: '在曼谷展会上向泰国客户介绍公司产品，练习英语表达和跨文化沟通', country: '泰国', countryFlag: '🇹🇭', category: 'reception', level: 'intermediate', levelText: '中级', duration: 15, plays: 256 },
  { id: '3', title: '印尼供应商付款谈判', description: '与印尼供应商讨论付款方式和账期，练习商业谈判策略', country: '印尼', countryFlag: '🇮🇩', category: 'negotiation', level: 'advanced', levelText: '高级', duration: 20, plays: 189 },
  { id: '4', title: '新加坡客户视频会议', description: '与新加坡客户进行线上季度回顾会议，练习商务汇报和讨论', country: '新加坡', countryFlag: '🇸🇬', category: 'meeting', level: 'intermediate', levelText: '中级', duration: 15, plays: 412 },
  { id: '5', title: '马来西亚订单跟进电话', description: '致电马来西亚客户跟进订单进度，练习电话沟通和问题处理', country: '马来西亚', countryFlag: '🇲🇾', category: 'phone', level: 'beginner', levelText: '初级', duration: 8, plays: 567 },
  { id: '6', title: '菲律宾售后投诉处理', description: '处理菲律宾客户的售后投诉，练习危机沟通和解决方案表达', country: '菲律宾', countryFlag: '🇵🇭', category: 'crossborder', level: 'intermediate', levelText: '中级', duration: 12, plays: 198 },
  { id: '7', title: '越南物流方案讨论', description: '与越南物流商讨论运输方案和清关流程', country: '越南', countryFlag: '🇻🇳', category: 'crossborder', level: 'intermediate', levelText: '中级', duration: 15, plays: 145 },
  { id: '8', title: '泰国合作伙伴签约', description: '与泰国合作伙伴讨论合同条款并完成签约流程', country: '泰国', countryFlag: '🇹🇭', category: 'negotiation', level: 'advanced', levelText: '高级', duration: 25, plays: 89 },
])

const filteredScenarios = computed(() => {
  return scenarios.value.filter(item => {
    const catMatch = activeCategory.value === 'all' || item.category === activeCategory.value
    const countryMatch = activeCountry.value === 'all' || item.country === getCountryName(activeCountry.value)
    return catMatch && countryMatch
  })
})

function getCountryName(id: string): string {
  const map: Record<string, string> = {
    vietnam: '越南', thailand: '泰国', indonesia: '印尼',
    singapore: '新加坡', malaysia: '马来西亚', philippines: '菲律宾',
  }
  return map[id] || ''
}

function goToChat(id: string) {
  uni.navigateTo({ url: `/pages/scenario/chat/index?id=${id}` })
}
</script>

<style scoped>
.scenario-page {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.category-scroll {
  background: #fff;
  padding: 20rpx 0;
  white-space: nowrap;
}

.category-list {
  display: inline-flex;
  gap: 16rpx;
  padding: 0 24rpx;
}

.category-tag {
  display: inline-block;
  padding: 12rpx 28rpx;
  background: #f0f0f0;
  border-radius: 32rpx;
  font-size: 26rpx;
  color: #666;
  white-space: nowrap;
}

.category-tag.active {
  background: #E8F0FE;
  color: #1A73E8;
  font-weight: 600;
}

.country-scroll {
  background: #fff;
  padding: 16rpx 0;
  border-top: 1rpx solid #f0f0f0;
  white-space: nowrap;
}

.country-list {
  display: inline-flex;
  gap: 12rpx;
  padding: 0 24rpx;
}

.country-tag {
  display: inline-block;
  padding: 8rpx 20rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  font-size: 24rpx;
  color: #666;
  white-space: nowrap;
}

.country-tag.active {
  background: #1A73E8;
  color: #fff;
}

.scenario-list {
  flex: 1;
  padding: 24rpx;
}

.scenario-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
}

.scenario-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.scenario-country {
  font-size: 24rpx;
  color: #666;
}

.scenario-level {
  font-size: 22rpx;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
}

.scenario-level.beginner {
  background: #E8F5E9;
  color: #34A853;
}

.scenario-level.intermediate {
  background: #FFF3E0;
  color: #FBBC04;
}

.scenario-level.advanced {
  background: #FCE4EC;
  color: #EA4335;
}

.scenario-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 8rpx;
}

.scenario-desc {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 16rpx;
}

.scenario-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.scenario-duration,
.scenario-plays {
  font-size: 24rpx;
  color: #999;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 16rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}

.ellipsis-2 {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
