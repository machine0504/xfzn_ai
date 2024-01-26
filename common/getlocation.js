	var QQMapWX = require('../common/qqmap-wx-jssdk.js');
	var qqmapsdk;
	const address=()=>{
		return new Promise((resolve,reject)=>{
			qqmapsdk = new QQMapWX({
				key: '5WHBZ-IF4H5-VIQIA-ID6LJ-CQQU6-TGBCV'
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