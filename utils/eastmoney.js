const API = 'https://datacenter-web.eastmoney.com/api/data/v1/get'

function request(params) {
  const query = Object.keys(params)
    .map(key => `${key}=${encodeURIComponent(params[key])}`)
    .join('&')
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API}?${query}`,
      header: { Referer: 'https://data.eastmoney.com/' },
      success(res) {
        const data = res.data
        if (res.statusCode === 200 && data && data.success && data.result) {
          resolve(data.result.data || [])
          return
        }
        reject(new Error('东方财富数据接口返回异常'))
      },
      fail: reject
    })
  })
}

function amount(value) {
  const number = Number(value) || 0
  return `${(number / 100000000).toFixed(2)}亿`
}

function volume(value) {
  const number = Number(value) || 0
  return `${(number / 10000).toFixed(2)}万股`
}

function rate(value) {
  const number = Number(value) || 0
  return `${number >= 0 ? '+' : ''}${number.toFixed(2)}%`
}

function premium(value) {
  const number = (Number(value) || 0) * 100
  return `${number >= 0 ? '+' : ''}${number.toFixed(2)}%`
}

function fetchRankData(date) {
  return request({
    reportName: 'RPT_DAILYBILLBOARD_DETAILSNEW',
    columns: 'SECURITY_CODE,SECURITY_NAME_ABBR,CHANGE_RATE,BILLBOARD_NET_AMT,BILLBOARD_BUY_AMT,BILLBOARD_SELL_AMT,EXPLANATION,TRADE_DATE,CLOSE_PRICE',
    pageNumber: 1,
    pageSize: 5000,
    sortColumns: 'BILLBOARD_NET_AMT',
    sortTypes: '-1',
    source: 'WEB',
    client: 'WEB',
    filter: `(TRADE_DATE='${date}')`
  }).then(list => list.map(item => ({
    code: item.SECURITY_CODE,
    name: item.SECURITY_NAME_ABBR,
    close: Number(item.CLOSE_PRICE).toFixed(2),
    change: rate(item.CHANGE_RATE),
    reason: item.EXPLANATION,
    buy: amount(item.BILLBOARD_BUY_AMT),
    sell: amount(item.BILLBOARD_SELL_AMT),
    net: amount(item.BILLBOARD_NET_AMT)
  })))
}

function fetchBulkData(date) {
  return request({
    reportName: 'RPT_DATA_BLOCKTRADE',
    columns: 'TRADE_DATE,SECURITY_CODE,SECURITY_NAME_ABBR,CHANGE_RATE,CLOSE_PRICE,DEAL_PRICE,PREMIUM_RATIO,DEAL_VOLUME,DEAL_AMT,BUYER_NAME,SELLER_NAME',
    pageNumber: 1,
    pageSize: 5000,
    sortColumns: 'DEAL_AMT',
    sortTypes: '-1',
    source: 'WEB',
    client: 'WEB',
    filter: `(TRADE_DATE='${date}')`
  }).then(list => list.map(item => ({
    code: item.SECURITY_CODE,
    name: item.SECURITY_NAME_ABBR,
    price: Number(item.DEAL_PRICE).toFixed(2),
    premium: premium(item.PREMIUM_RATIO),
    volume: volume(item.DEAL_VOLUME),
    amount: amount(item.DEAL_AMT),
    buyer: item.BUYER_NAME || '—',
    seller: item.SELLER_NAME || '—'
  })))
}

module.exports = { fetchRankData, fetchBulkData }
