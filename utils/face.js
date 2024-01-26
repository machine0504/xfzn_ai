import Vue from 'vue';
import store from '@/store/index.js';
const _this = Vue.prototype;
/**
 * 实名认证
 * @author 王小天
 * @param {Object} data 实名参数
 * @param {String} data.grqch 实名姓名
 * @param {String} data.zjhm 实名证件号码
 * @param {Object} returnUrlObj 回调URL参数
 */

let baseUrl = 'https://www.fangwinwin.com.cn:30999/fww-ui';//测试
if(uni.getAccountInfoSync()&&uni.getAccountInfoSync().miniProgram.envVersion==='release'){
	baseUrl = 'https://www.fangwinwin.com.cn/fww-ui';//正式
}
const face = (data,returnUrlObj={},llywmc,repalce)=>{
	return new Promise(async (resolve,reject)=>{
		if(repalce === void 0){
			repalce = false;
		}
		await _this.$com.showLoading();
		await _this.$api.getFaceIDtoken({
			return_url:_this.$util.objectToUrl('https://www.fangwinwin.com.cn:30999/fangww-ui/html',returnUrlObj),
			notify_url:baseUrl+'/appfaceication/notifyCallback',
			action_http_method:'GET',
			idcard_name:data.grqch,
			grqch:data.grqch,
			idcard_number:data.zjhm,
			zjhm:data.zjhm,
			llywmc,
		},{...(llywmc==='个人新建'?{header:{AITTUSERTOKEN:returnUrlObj.token}}:{})}).then(async res=>{
			await _this.$com.hideLoading();
			store.commit('moduleFace/setResultObj',{biz_id:res.biz_id,biz_no:res.biz_no,llywmc});
			if(repalce){
				uni.redirectTo({
					url:_this.$util.objectToUrl('/pages/subPackages/face/face',{face_token:res.token})
				})
			}else{
				uni.navigateTo({
					url:_this.$util.objectToUrl('/pages/subPackages/face/face',{face_token:res.token})
				})
				
			}
		}).catch(async err=>{
			await _this.$com.hideLoading();
			await _this.$com.showModal(`实名认证初始化失败,请重试!`);
		})
	})
}
export default {
	face
}