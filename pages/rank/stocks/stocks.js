const { reportDate, rankData } = require('../../../data/daily-data')
const { fetchRankData } = require('../../../utils/eastmoney')

Page({
  data: { reportDate, reason: '', list: [], all: [], keyword: '' },
  onLoad(options) {
    const reason = decodeURIComponent(options.reason || '')
    const list = rankData.filter(item => item.reason === reason)
    this.setData({ reason, list, all: list })
    fetchRankData(reportDate)
      .then(all => {
        const group = all.filter(item => item.reason === reason)
        this.setData({ list: group, all: group })
      })
      .catch(() => {})
  },
  onSearch(e) {
    const keyword = e.detail.value.trim()
    const list = this.data.all.filter(item => item.code.includes(keyword) || item.name.includes(keyword))
    this.setData({ keyword, list })
  }
})
