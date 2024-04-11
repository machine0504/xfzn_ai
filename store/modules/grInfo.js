export default {
	namespaced:true,
	state: {
		userinfo:null,
		ssdwlb:null,
		choosedArr:null,
	},
	getters: {
		getGrInfo(state){
			return state.userinfo
		}
	},
	//同步
	mutations: {
		setGrInfo(state,data){
			console.log(123,state,data)
			state.userinfo = data.userinfo;
			state.ssdwlb=data.ssdwlb
			if(data.userinfo){
				if(data.dwinfo){
					data.userinfo.dwinfo = data.dwinfo;
					data.userinfo.ssdwlb=data.ssdwlb
					data.userinfo.dwinfo.dwid = data.dwid;
				}
				// uni.setStorageSync('_userinfo', JSON.stringify(data.userinfo))
				// uni.setStorageSync('_ssdwlb',JSON.stringify(data.ssdwlb))
			}
			if(data[0]){
				if(data[0].hlist){
					uni.setStorageSync('_choosedArr', JSON.stringify(data))
				}
			}
		},
		setVipInfo(state,data){
			state.grInfo.vip = {
				...state.grInfo.vip,
				...data
			};
		}
	},
	//异步
	actions: { 
		
	}
}