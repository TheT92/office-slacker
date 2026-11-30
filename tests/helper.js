// 测试公用：OS 命名空间和可复现的随机数。摸鱼大作战的模块由各测试文件自己按需 require。
globalThis.OS = globalThis.OS || {};
const OS = globalThis.OS;
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
module.exports = { OS, mulberry32 };
