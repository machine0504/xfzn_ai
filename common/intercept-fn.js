//interceptFn 前置函数 用于判断
import Vue from 'vue';
import store from '@/store/index.js';
const _this = Vue.prototype;

export default {
	/**
	 * interceptCom 校验登录 实名认证 是否vip
	 * @author 王小天
	 */
	interceptCom:()=>{
		let isLogin = store.getters['moduleLogin/getLogin'];
		let grInfo = store.getters['moduleGrInfo/getGrInfo'];
		//let currentPage = getCurrentPages();
		return new Promise((resolve,reject)=>{
			if(isLogin&&grInfo){
				if(grInfo.smrz===1){
					if(grInfo.vip&&grInfo.vip.isVip===true){
						resolve(true);
					}else{
						//非vip
						_this.$com.hideLoading();
						_this.$com.showModal('您的VIP服务未开通或已过期,请及时购买!以免影响您的体验!',['去购买']).then(async()=>{
							uni.navigateTo({
								url:'/pages/subPackages/service/service'
							})
						})
					}
				}else{
					//未实名
					_this.$com.hideLoading();
					_this.$com.showModal('为保障您的合法权益，使用本系统需要实名认证！',['去认证']).then(async ()=>{
						await _this.$util.face({grqch:res.grInfo.grqch,zjhm:res.grInfo.zjhm},{token:res.token},'个人新建');
					})
				}
			}else{
				//未登录
				if(store.getters['moduleLogin/getToken']){
					_this.$com.autoLogin();
				}else if(store.getters['moduleLogin/getOpenid']){
					_this.$com.wxLogin();
				}
			}
		})
	}
} 