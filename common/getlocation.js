	var QQMapWX = require('../common/qqmap-wx-jssdk.js');
	var qqmapsdk;
	const address=()=>{
		return new Promise((resolve,reject)=>{
			qqmapsdk = new QQMapWX({
				key: 'XNHBZ-E6BC4-ODNUZ-X5ER5-BFIYK-UVBGW'
			});
			qqmapsdk.reverseGeocoder({
				success:(res)=>{
					resolve(res)
				},
				fail:(err)=>{
					console.log(123,err)
					reject(err)
				}
			})
		})
	}
	export{
		address
	}