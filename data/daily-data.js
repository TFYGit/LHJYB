// 东方财富公开数据接口快照（获取时间：2026-08-21）。
// 为便于预览，页面保留了按净额/成交额排序的前 15 条真实记录。
// 正式上线时请改为由自有后端定时获取、清洗并提供数据。
const reportDate = '2026-08-21'

const rankData = [
  { code: '600547', name: '山东黄金', close: '37.05', change: '+4.96%', reason: '非S证券连续三个交易日内收盘价格涨幅偏离值累计达到20%的证券', buy: '33.72亿', sell: '25.16亿', net: '8.56亿' },
  { code: '300142', name: '沃森生物', close: '16.10', change: '+6.48%', reason: '日换手率达到30%的前5只证券', buy: '12.17亿', sell: '7.11亿', net: '5.06亿' },
  { code: '002716', name: '湖南白银', close: '10.42', change: '+10.03%', reason: '日涨幅偏离值达到7%的前5只证券', buy: '7.56亿', sell: '3.48亿', net: '4.09亿' },
  { code: '002396', name: '星网锐捷', close: '33.17', change: '+10.02%', reason: '日涨幅偏离值达到7%的前5只证券', buy: '6.38亿', sell: '2.35亿', net: '4.03亿' },
  { code: '603330', name: '天洋新材', close: '9.97', change: '+10.04%', reason: '有价格涨跌幅限制的日收盘价格涨幅偏离值达到7%的前五只证券', buy: '2.66亿', sell: '0.58亿', net: '2.08亿' },
  { code: '603330', name: '天洋新材', close: '9.97', change: '+10.04%', reason: '有价格涨跌幅限制的日价格振幅达到15%的前五只证券', buy: '2.66亿', sell: '0.58亿', net: '2.08亿' },
  { code: '603330', name: '天洋新材', close: '9.97', change: '+10.04%', reason: '有价格涨跌幅限制的日换手率达到20%的前五只证券', buy: '2.66亿', sell: '0.58亿', net: '2.08亿' },
  { code: '688185', name: '康希诺', close: '77.32', change: '+20.01%', reason: '有价格涨跌幅限制的日收盘价格涨幅达到15%的前五只证券', buy: '4.15亿', sell: '2.14亿', net: '2.02亿' },
  { code: '688185', name: '康希诺', close: '77.32', change: '+20.01%', reason: '有价格涨跌幅限制的连续3个交易日内收盘价格涨幅偏离值累计达到30%的证券', buy: '4.23亿', sell: '2.25亿', net: '1.98亿' },
  { code: '600110', name: '诺德股份', close: '10.74', change: '+10.04%', reason: '有价格涨跌幅限制的日收盘价格涨幅偏离值达到7%的前五只证券', buy: '4.58亿', sell: '2.70亿', net: '1.88亿' },
  { code: '300016', name: '北陆药业', close: '10.44', change: '+20.00%', reason: '日涨幅达到15%的前5只证券', buy: '2.65亿', sell: '1.01亿', net: '1.65亿' },
  { code: '688114', name: '华大智造', close: '74.79', change: '+8.22%', reason: '有价格涨跌幅限制的连续3个交易日内收盘价格涨幅偏离值累计达到30%的证券', buy: '6.09亿', sell: '4.49亿', net: '1.60亿' },
  { code: '600664', name: '哈药股份', close: '8.17', change: '-10.02%', reason: '有价格涨跌幅限制的日收盘价格跌幅偏离值达到7%的前五只证券', buy: '3.49亿', sell: '2.00亿', net: '1.49亿' },
  { code: '688828', name: '国仪公司', close: '89.59', change: '+10.39%', reason: '有价格涨跌幅限制的日换手率达到30%的前五只证券', buy: '2.61亿', sell: '1.32亿', net: '1.29亿' },
  { code: '600227', name: '赤天化', close: '3.95', change: '+5.62%', reason: '有价格涨跌幅限制的日换手率达到20%的前五只证券', buy: '1.95亿', sell: '0.70亿', net: '1.26亿' }
]

const bulkData = [
  { code: '301236', name: '软通动力', price: '37.07', premium: '-0.30%', volume: '1715.14万股', amount: '6.36亿', buyer: '中国银河证券北京安贞门营业部', seller: '长城国瑞证券北京远大路营业部' },
  { code: '001309', name: '德明利', price: '415.12', premium: '0.00%', volume: '26.49万股', amount: '1.10亿', buyer: '广发证券深圳福华一路营业部', seller: '机构专用' },
  { code: '511110', name: '易方达上证基准做市公司债ETF', price: '103.19', premium: '0.00%', volume: '100.00万份', amount: '1.03亿', buyer: '中信证券总部', seller: '机构专用' },
  { code: '551500', name: '易方达中证AAA科技创新公司债ETF', price: '102.21', premium: '0.00%', volume: '100.00万份', amount: '1.02亿', buyer: '中信证券总部', seller: '机构专用' },
  { code: '300750', name: '宁德时代', price: '391.15', premium: '0.00%', volume: '25.44万股', amount: '9950.86万', buyer: '华福证券宁德天湖东路营业部', seller: '机构专用' },
  { code: '688279', name: '峰岹科技', price: '174.72', premium: '-1.70%', volume: '50.00万股', amount: '8736.00万', buyer: '瑞银证券上海花园石桥路营业部', seller: '中信证券上海万源路营业部' },
  { code: '603256', name: '宏和科技', price: '123.66', premium: '-11.93%', volume: '49.10万股', amount: '6071.71万', buyer: '中国国际金融上海分公司', seller: '国泰海通证券上海普陀区铜川路营业部' },
  { code: '300750', name: '宁德时代', price: '391.15', premium: '0.00%', volume: '12.72万股', amount: '4975.43万', buyer: '华福证券宁德天湖东路营业部', seller: '机构专用' },
  { code: '688409', name: '富创精密', price: '187.74', premium: '-10.17%', volume: '25.00万股', amount: '4693.50万', buyer: '机构专用', seller: '中信证券大连东港商务区营业部' },
  { code: '300782', name: '卓胜微', price: '72.10', premium: '-6.53%', volume: '57.54万股', amount: '4148.79万', buyer: '国泰海通证券宜兴氿滨南路营业部', seller: '申万宏源证券宜兴阳泉中路营业部' },
  { code: '002842', name: '翔鹭钨业', price: '38.09', premium: '-3.50%', volume: '100.00万股', amount: '3809.00万', buyer: '中信建投证券北京东城分公司', seller: '国投证券潮州饶平营业部' },
  { code: '603023', name: '威帝股份', price: '3.65', premium: '-10.10%', volume: '926.06万股', amount: '3380.12万', buyer: '民生证券北京望京营业部', seller: '民生证券厦门分公司' },
  { code: '603256', name: '宏和科技', price: '123.66', premium: '-11.93%', volume: '25.90万股', amount: '3202.79万', buyer: '中国国际金融上海分公司', seller: '国泰海通证券上海普陀区铜川路营业部' },
  { code: '511110', name: '易方达上证基准做市公司债ETF', price: '103.19', premium: '0.00%', volume: '30.00万份', amount: '3095.67万', buyer: '中信证券总部', seller: '机构专用' },
  { code: '551500', name: '易方达中证AAA科技创新公司债ETF', price: '102.21', premium: '0.00%', volume: '30.00万份', amount: '3066.21万', buyer: '中信证券总部', seller: '机构专用' }
]

module.exports = { reportDate, rankData, bulkData }
