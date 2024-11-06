export default {
	namespaced:true,
	state: {
		resultObj:{
			biz_id:'',
			biz_no:'',
		}
	},
	getters: {
		getResultObj(state){
			return state.resultObj;
		}
	},
	//同步
	mutations: {
		setResultObj(state,data){
			state.resultObj = data;
		}
	},
	//异步
	actions: { 
		
	}
}