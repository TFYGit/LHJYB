const { reportDate, rankData, bulkData } = require('../../data/daily-data')
const { fetchRankData, fetchBulkData } = require('../../utils/eastmoney')

Page({
  data: { reportDate, rankCount: rankData.length, bulkCount: bulkData.length, source: '今日快照' },
  onShow() {
    this.loadCounts()
  },
  loadCounts() {
    Promise.all([fetchRankData(reportDate), fetchBulkData(reportDate)])
      .then(([rankList, bulkList]) => {
        this.setData({
          rankCount: rankList.length,
          bulkCount: bulkList.length,
          source: '实时数据'
        })
      })
      .catch(() => {})
  },
  goRank() { wx.switchTab({ url: '/pages/rank/rank' }) },
  goBulk() { wx.switchTab({ url: '/pages/bulk/bulk' }) }
})
