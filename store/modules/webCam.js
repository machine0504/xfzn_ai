export default {
	namespaced:true,
	state: {
		lastPicObj:{
			
		},
		datalist:[]
	},
	getters: {
		getLastPic(state){
			return state.lastPicObj;
		},
		getDataList(state){
			return state.datalist;
		}
	},
	//同步
	mutations: {
		setLastPic(state,data){
			if(data.picUrl){
				state.lastPicObj[`pic_${data.deviceSerial}`] = data.picUrl;
			}
		},
		setDataList(state,data){
			state.datalist
		},
	},
	//异步
	actions: { 
		
	}
}