// common/sm2-encrypt.js
const CryptoJS=require('@/static/js/sm2/crypto-js.js')
console.log(88555,CryptoJS)
if (typeof window !== 'undefined') {
  window.CryptoJS = CryptoJS;
} else if (typeof global !== 'undefined') {
  global.CryptoJS = CryptoJS;
}
// 引入 SM2 加密库（确保文件路径正确）
import '../static/js/sm2/sm2.js'

/**
 * SM2 加密方法
 * @param {string} str - 需要加密的字符串
 * @return {string} 加密后的16进制字符串或原始字符串
 */
const sm2EncryptionFn = (str) => {
  const startDate = new Date();
  
  try {
    // 固定公钥（从你的代码中提取）
    const sm2Pubkey = '04d91a24a5239d6bd78068f8876f94153f64751d79c5135bca90da451bd425e23520a6e2ed9392b55c2fd0597820fae8e577c8f9cad79230cc92088c899342bc9f';
    
    if (typeof sm2Encrypt === 'function') {
      // 执行加密
      const encrypted = sm2Encrypt(str, sm2Pubkey, 1);
      
      const endDate = new Date();
      const time = (endDate - startDate) / 1000;
      console.log('SM2加密耗时:', time + '秒');
      
      return encrypted;
    } else {
      console.warn('sm2Encrypt 函数未定义，返回原始字符串');
      return str;
    }
  } catch (e) {
    console.error('SM2加密失败:', e);
    return str;
  }
}

// 导出方法而不是挂载到 window
export default sm2EncryptionFn;