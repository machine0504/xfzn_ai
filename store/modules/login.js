export default {
	namespaced:true,
	state: {
		loginBoolean:false,
		openid:'',
		jsapi_ticket:'',
		token:'',
		city:'',
		autoLogin:false,
		xzqh:null,
		xzqhVersion:'',
		tempSelectList:null,
		zdVersion:'',
		msgTmplates:[]
	},
	getters: {
		getxzqhVersion(state){
			return state.xzqhVersion
		},
		getXzqh(state){
			return state.xzqh
		},
		getzdVersion(state){
			return state.zdVersion
		},
		getTempSelectList(state){
			return state.tempSelectList
		},
		getLogin(state){
			return state.loginBoolean;
		},
		getOpenid(state){
			return state.openid;
		},
		getJsapiTicket(state){
			if(state.jsapi_ticket&&state.jsapi_ticket!=''){
				return state.jsapi_ticket;
			}else{
				state.jsapi_ticket = uni.getStorageSync('jsapi_ticket');
				return state.jsapi_ticket;
			}
		},
		getToken(state){
			return state.token
			// if(state.token&&state.token!=''){
			// 	return state.token;
			// }else{
			// 	state.token = uni.getStorageSync('xlw_token');
			// 	return state.token;
			// }
		},
		getCity(state){
			return state.city;
		},
		getAutoLogin(state){
			return state.autoLogin;
		},
		getMsgTmplates(state){
			return state.msgTmplates;
		}
	},
	//同步
	mutations: {
		setxzqhVersion(state,str){
			state.xzqhVersion=str
		},
		setXzqh(state,str){
			state.xzqh=str
		},
		setzdVersion(state,str){
			state.zdVersion=str
		},
		setTempSelectList(state,str){
			state.tempSelectList=str
		},
		setLogin(state,boolean){
			state.loginBoolean = boolean;
		},
		setOpenid(state,str){
			console.log(41522,str)
			state.openid = str;
			// uni.setStorageSync('openid',str)
		},
		setJsapiTicket(state,str){
			state.jsapi_ticket = str;
		},
		setToken(state,str){
			state.token = str;
			// uni.setStorageSync('xlw_token',str);
		},
		setCity(state,str){
			state.city = str;
		},
		setAutoLogin(state,boolean){
			state.autoLogin = boolean;
		},
		setMsgTmplates(state,data){
			state.msgTmplates = data;
		},
	},
	//异步
	actions: { 
		
	}
}