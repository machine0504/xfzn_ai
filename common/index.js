/*eslint-disable*/
import JSEncrypt from 'jsencrypt';
const deviceType=()=>{
	return new Promise((resolve,reject)=>{
		//PC还是移动端
			if(navigator){
				//小程序识别不到navigator
				let userAgentInfo = navigator.userAgent;
				let Agents = [ "Android", "webOS", "iPhone", "iPod", "iPad", "BlackBerry", "SymbianOS", "Windows Phone" ];
				let flag = true;
				Agents.forEach( val => {
					if ( userAgentInfo.indexOf( val ) != -1 ) {
						flag = false;
					}
				} )
				const Type = flag ? "PC" : "Mobile";
				resolve(Type)
			}else{
				resolve(false)
			}
		})
	}
	//加密
const encryptData=(data, publicKey='MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDLMA6e6aTFt6aMjiJXnzJAtmx/I83cCjt/I/h9sH0YFaMK5JDc8QfrK4xf2y/ti0P1Un4DkQhPr2gKmENj815oA6cGZvRRYWGslzCRqyr2t+sop3GsA6MVts72d6S6+cE4qYLYHhLCNcOuUsEZQchOBvzzgNAV5Hae4zCZ3fGfMwIDAQAB')=>{
	  const encrypt = new JSEncrypt();
	  encrypt.setPublicKey(publicKey);
	  const encryptedData = encrypt.encrypt(data);
	  return encryptedData;
}
export default{
	deviceType,
	encryptData
}