const { reportDate, bulkData } = require('../../data/daily-data')
const { fetchBulkData } = require('../../utils/eastmoney')

Page({
  data: { reportDate, list: bulkData, all: bulkData, keyword: '', source: '快照', loading: false },
  onLoad() {
    this.setData({ loading: true })
    fetchBulkData(reportDate)
      .then(list => this.setData({ list, all: list, source: '实时数据' }))
      .catch(() => wx.showToast({ title: '实时数据加载失败，已展示快照', icon: 'none' }))
      .finally(() => this.setData({ loading: false }))
  },
  onSearch(e) {
    const keyword = e.detail.value.trim()
    const list = this.data.all.filter(item => item.code.includes(keyword) || item.name.includes(keyword))
    this.setData({ keyword, list })
  }
})
