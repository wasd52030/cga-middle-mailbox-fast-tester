// ref -> https://medium.com/@1412chen/day-js-%E9%A1%AF%E7%A4%BA-%E6%B0%91%E5%9C%8B%E5%B9%B4-dcff4d9393d8
const KMTYear = (o, c, f) => { // locale needed later
  const { prototype } = c;
  const oldFormat = prototype.format;
  prototype.format = function (formatStr) {
    const yearBias = 1911;
    const str = formatStr;
    const result = str.replace(/(\[[^\]]+])|KKKK|KK/g, (match, a) => {
      const year = String(this.$y - yearBias);
      const args = match === 'KK' ? [year.slice(-2), 2] : [year, 4];
      return a || this.$utils().s(...args, '');
    })
    return oldFormat.bind(this)(result);
  }
}

export default KMTYear;