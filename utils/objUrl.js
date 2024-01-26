/**
 * url转换成Object
 * @author 王小天
 * @param {String} urlStr 要转换的url
 */
const urlToObject = (urlStr)=>{
	let returnObj = {};
	if(urlStr&&urlStr.indexOf('?')!=-1){
		let string = urlStr.split('?')[1].split('&');
		for(let i = 0;i<string.length;i++){
				let str = string[i].split('=');
				if(str[0]!=''){
					returnObj[str[0]]=decodeURIComponent(str[1]);
				}
		}
	}
	return returnObj;
}
/**
 * Object转换成url
 * @author 王小天
 * @param {String} urlStr 要拼接的url
 * @param {Object} obj 要转换的Object
 */
const objectToUrl = (urlStr,obj)=>{
	let returnUrl = urlStr;
	let arr = [];
	for(let i in obj){
			if (obj.hasOwnProperty(i)) {
				arr.push(encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]));
			}
	}
	if(arr.join("&")){
		returnUrl = (returnUrl.indexOf('?')!=-1)?(returnUrl+'&'+arr.join("&")):(returnUrl+'?'+arr.join("&"));
	}
	return returnUrl;
}
	
export default {
	urlToObject,
	objectToUrl
}