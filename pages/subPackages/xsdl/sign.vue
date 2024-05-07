<template>
	<view class="">
		<Signature ref="sig" v-model="signval"></Signature>
	</view>
</template>

<script>
	import Signature from '@/components/sin-signature/sin-signature.vue'
	export default{
		data(){
			return{
				ywbh:''
			}
		},
		components:{
			Signature,
		},
		onLoad(option) {
			this.ywbh=option.ywbh
		},
		async onReady() {
			let s = await this.$refs.sig.getSyncSignature();
			console.log('组件版本', this.$refs.sig.VERSION);
			console.log('签名数据', s);
			console.log(this.signval)
			// svgToPng(s, (pngBase64) => {
			//   if (pngBase64) {
			// 	console.log('转换成功，PNG的base64：', pngBase64);
			//   } else {
			// 	console.error('转换失败');
			//   }
			// });
			// if(s){
			// 	await this.$http.post('/iinew/file/uploadAndCreateHd',{
			// 		imgdata:s.split(',')[1],
			// 		ywbh:this.ywbh,
			// 		wjmc:'电子签名',
			// 		suffix:'svg'
			// 	}).then(async res0=>{
			// 		await this.$http.post('/business/dxxy/saveData',{
			// 			ywbh:this.ywbh
			// 		}).then(async res=>{
			// 			await this.$api.getLoginedUserInfo().then(async res3 => {
			// 				res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
			// 				await this.$store.commit('moduleGrInfo/setGrInfo', res3);
			// 				await uni.showModal({
			// 					title:'提示',
			// 					content:'销售代理开通成功',
			// 					showCancel:false,
			// 					success: (res4) => {
			// 						if(res4.confirm){
			// 							// uni.switchTab({
			// 							// 	url:'/pages/index/index'
			// 							// })
			// 							// uni.navigateBack()
			// 						}
			// 					}
			// 				})
			// 			});
			// 		})
			// 	})
			// }else{
			// 	uni.navigateBack()
			// }
		}
	}
</script>

<style>
</style>