const { reportDate, rankData } = require('../../data/daily-data')
const { fetchRankData } = require('../../utils/eastmoney')

function groupByReason(list) {
  const groups = {}
  list.forEach(item => {
    if (!groups[item.reason]) groups[item.reason] = []
    groups[item.reason].push(item)
  })
  return Object.keys(groups).map(reason => ({
    reason,
    count: groups[reason].length,
    stocks: groups[reason].map(item => item.name).join('、')
  }))
}

Page({
  data: { reportDate, groups: groupByReason(rankData), total: rankData.length, loading: false, source: '快照' },
  onLoad() {
    this.loadAll()
  },
  loadAll() {
    this.setData({ loading: true })
    fetchRankData(reportDate)
      .then(list => this.setData({ groups: groupByReason(list), total: list.length, source: '实时数据' }))
      .catch(() => wx.showToast({ title: '实时数据加载失败，已展示快照', icon: 'none' }))
      .finally(() => this.setData({ loading: false }))
  },
  openGroup(e) {
    const reason = e.currentTarget.dataset.reason
    wx.navigateTo({ url: `/pages/rank/stocks/stocks?reason=${encodeURIComponent(reason)}` })
  }
})
