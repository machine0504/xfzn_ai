import Vue from 'vue';
import store from '@/store/index.js';
const _this = Vue.prototype;
export default {
	/**
	 * 刷新自动登录
	 * @author 王小天
	 */
	autoLogin:async (callBack,errBack,vipTip=true,smrzTip=true)=>{
		if(store.getters['moduleLogin/getToken']){
			await _this.$com.showLoading();
			await _this.$api.getLoginedUserInfo({}).then(async res=>{
				store.commit('moduleGrInfo/setGrInfo',{...res.grInfo});
				store.commit('moduleLogin/setLogin',true);
				await _this.$com.hideLoading();
				if(+res.grInfo.smrz===1){
					//提示购买vip
					if(vipTip&&res.grInfo.vip&&!res.grInfo.vip.isVip){
						_this.$com.showModal('您的VIP服务未开通或已过期,请及时购买!以免影响您的体验!',['去购买']).then(async()=>{
							uni.navigateTo({
								url:'/pages/subPackages/service/service'
							})
						})
					}else if(callBack){
						callBack();
					}
				}else{
					//提示实名
					if(smrzTip){
						_this.$com.showModal('为保障您的合法权益，使用本系统需要完成实名认证！',['去认证']).then(async ()=>{
								await _this.$util.face({grqch:res.grInfo.grqch,zjhm:res.grInfo.zjhm},{token:res.token},'个人新建');
							})
					}
				}
			}).catch(err=>{
				_this.$com.hideLoading();
				if(errBack){
					errBack(err);
				}
			})
		}	
	},
	/**
	 * 微信公众号、小程序单点登录
	 * @author 王小天
	 * @param {String} openid 微信公众号获取的openid
	 */
	wxLogin:async (openid,vipTip=true)=>{
		//根据openid 登陆
		let openId = openid?openid:store.getters['moduleLogin/getOpenid'];
		// let openId='o0utL5Ub_4rdFvCi05kPJurAEjWI'
		if(!openId){
			return false;
		}
		if(!store.getters['moduleLogin/getToken']){
			await _this.$api.login({openid:openId}).then(async res=>{
				//保存token
				// res.grInfo.dwInfo=res.grInfo.dqdwinfo
				// store.commit('moduleGrInfo/setGrInfo',{...res.grInfo,...{dlzh:openId}});
				// store.commit('moduleLogin/setToken',res.token);
				// store.commit('moduleLogin/setLogin',true);
				// await _this.$com.hideLoading();
				// if(+res.grInfo.smrz===1){
				// 	//提示购买vip
				// 	if(res.grInfo.vip&&!res.grInfo.vip.isVip){
				// 		_this.$com.showModal('您的VIP服务未开通或已过期,请及时购买!以免影响您的体验!',['去购买']).then(async()=>{
				// 			uni.navigateTo({
				// 				url:'/pages/subPackages/service/service'
				// 			})
				// 		})
				// 	}
				// }else{
				// 	//提示实名
				// 	_this.$com.showModal('为保障您的合法权益，使用本系统需要完成实名认证！',['去认证']).then(async ()=>{
				// 		await _this.$util.face({grqch:res.grInfo.grqch,zjhm:res.grInfo.zjhm},{token:res.token},'个人新建');
				// 	})
				// }
				if(res.isRegister=='否'){
					uni.navigateTo({
						url:'/pages/subPackages/login/authorize'
					});
				}else{
					// res.grInfo.dwInfo=res.grInfo.dqdwinfo
					// store.commit('moduleGrInfo/setGrInfo',{...res.grInfo,...{dlzh:openId}});
					await store.commit('moduleLogin/setToken',res.token);
					await store.commit('moduleLogin/setLogin',true);
					await _this.$api.getLoginedUserInfo().then(async res1=>{
						res1.userinfo.dqdwlb = res1.dwinfo.dwlb
						store.commit('moduleGrInfo/setGrInfo',res1);
						await _this.$api.queryMsgTmplates().then(async res=>{
							await store.commit('moduleLogin/setMsgTmplates',res);
							if(res.length>0){
								uni.getSetting({
									withSubscriptions:true,
								   success:async(re)=>{
										let subscriptionsSetting = re.subscriptionsSetting;
										console.log('订阅消息:',subscriptionsSetting,res)
										let noAccept = false;
										let noSubscribe = false;
										let noSubscribeIds = [];
										let noAcceptIds = [];
										res.forEach(val=>{
											if(!subscriptionsSetting[`${val}`]){
												noSubscribe = true;
												noSubscribeIds.push(val);
											}else if(subscriptionsSetting[`${val}`]!='accept'){
												noAccept = true;
												noAcceptIds.push(val)
											}
										})
										console.log('未订阅...',noSubscribeIds)
										console.log('拒收...',noAcceptIds)
										if(noSubscribe){	
											uni.requestSubscribeMessage({tmplIds:noSubscribeIds});
										}else if(noAccept){	
											await _this.$com.showModal('为了您更好的体验服务,需要您在设置中接受相关通知!')
										}
										uni.switchTab({
											url:'/pages/index/index'
										})
								   }
								})
							}
						})
					})	
				}
			})
		}
	},
} 