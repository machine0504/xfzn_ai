/**
 * 保留N位小数
 * @author 王小天
 * @param {Number} value 要保留的数据
 * @param {Number} n 要保留的位数
 */
const round = (value,n)=>{
	return Math.round(value*Math.pow(10,n))/Math.pow(10,n);
}