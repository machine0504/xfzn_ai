import config from "./config.js";
import Vue from 'vue';
const _this = Vue.prototype;
import store from '@/store/index.js';
//字典版本 格式 '日期-版本';
const zdVersion = '20231116-001';
//行政区划版本 格式 '日期-版本';
const xzqhVersion = '20231116-001';
export default function initApp( ) {
	/**
	 * 页面跳转拦截器
	 */
	let list = [ "navigateTo", "redirectTo", "reLaunch", "switchTab" ];
	list.forEach( item => { //用遍历的方式分别为,uni.navigateTo,uni.redirectTo,uni.reLaunch,uni.switchTab这4个路由方法添加拦截器
		uni.addInterceptor( item, {
			invoke( e ) { // 调用前拦截
			console.log('路由拦截')
			let storageZdVersion=store.getters['moduleLogin/getzdVersion']?store.getters['moduleLogin/getzdVersion']:''
			let storageXzqhVersion=store.getters['moduleLogin/getxzqhVersion']?store.getters['moduleLogin/getxzqhVersion']:''
			//if (storageZdVersion != zdVersion) {
			if (!store.getters['moduleLogin/getTempSelectList']) {
				_this.$http.get('/dictionary/bzzdzAll').then(async res => {
					let tempSelectList={}
					res.forEach(val=>{
						if(val.sfyx==='有效'){
							if(tempSelectList[val.zddm]){
								tempSelectList[val.zddm].push(val)
							}else{
								tempSelectList[val.zddm] = [];
								tempSelectList[val.zddm].push(val);
							}
							
						}
					})
					//将标准字段值挂载到VUE上
					store.commit('moduleLogin/setTempSelectList',tempSelectList);
					store.commit('moduleLogin/setzdVersion',zdVersion);
				})
			}
			//if (storageXzqhVersion != xzqhVersion) {
			if (!store.getters['moduleLogin/getXzqh']) {
				 _this.$http.post('/iinew/xzqh/getAllXzqh').then(resxz=>{
					let sheng = []
					let shi = []
					let qxList = []
					resxz.forEach(val => {
						if ((val.dicvalue + '').indexOf('0000') > 0) {
							val.shiList = [];
							sheng.push(val);
						} else if ((val.dicvalue + '').substring(4, 6) != '00') {
							qxList.push(val)
						} else {
							val.qxList = []
							shi.push(val)
						}
					});
					qxList.forEach(item => {
						for (let i = 0; i < shi.length; i++) {
							if ((item.dicvalue + '').substring(0, 4) == (shi[i].dicvalue + '').substring(0, 4)) {
								shi[i].qxList.push(item)
								break;
							}
							if ((item.dicvalue + '').substring(0, 2) == '50') {
								if ((item.dicvalue + '').substring(0, 3) == (shi[i].dicvalue + '').substring(0, 3)) {
									shi[i].qxList.push(item)
									break;
								}
							}
						}
					})
					shi.forEach(item => {
						for (let i = 0; i < sheng.length; i++) {
							if ((item.dicvalue + '').substring(0, 2) == (sheng[i].dicvalue + '').substring(0, 2)) {
								sheng[i].shiList.push(item)
								break;
							}
						}
					})
					store.commit('moduleLogin/setXzqh',sheng);
					store.commit('moduleLogin/setxzqhVersion',xzqhVersion);
				 })
			}
			//获取用户的token
			const token = store.getters['moduleLogin/getToken'],
			//获取要跳转的页面路径（url去掉"?"和"?"后的参数）
			url = e.url.split( '?' )[ 0 ];
			let notNeed = config.whiteList.includes( url );
			// 如果在whiteList里面就不需要登录
			if ( notNeed) {
				console.log(125559,e)
				return e
			} else {
				//需要登录
				if (!token) {
					_this.$com.wxLogin('',true,url);
					return false;
				} else {
					console.log(125899,e)
					return e
				}
			}
			},
			returnValue(e){
				//_this.$util.wxInit(location.href.split('#')[0]);
			},
			fail( err ) { // 失败回调拦截 
				console.log( err );
				if ( Debug ) {
					console.log( err );
					uni.showModal( {
						content: JSON.stringify( err ),
						showCancel: false
					} );
				}
			}
		} )
	} )
}
