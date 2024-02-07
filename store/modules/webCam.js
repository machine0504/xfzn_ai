export default {
	namespaced:true,
	state: {
		lastPicObj:{
			
		}
	},
	getters: {
		getLastPic(state){
			return state.lastPicObj;
		}
	},
	//同步
	mutations: {
		setLastPic(state,data){
			if(data.picUrl){
				state.lastPicObj[`pic_${data.deviceSerial}`] = data.picUrl;
			}
		}
	},
	//异步
	actions: { 
		
	}
}