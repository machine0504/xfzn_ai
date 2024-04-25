<template>
	<view class="">
		
	</view>
</template>

<script>
	export default{
		data(){
			return{
				grInfo:null,
			}
		},
		onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			console.log(8445,this.grInfo)
			if(this.grInfo.smrz==1){
				if(this.grInfo.yhzh){
					uni.showModal({
						title:'提示',
						content:'尊敬的用户,开通分账入驻功能以后,将能发布应用模型。其他用户所购买您所发布的应用模型,购买额10%将自动转入您的账户余额,隔日自动提现到账!',
						cancelText:'取消',
						confirmText:'入驻',
						success: (res) => {
							if(res.confirm){
								this.$http.post('/model/application/saveShareProfitInfo',{}).then(res1=>{
									this.$api.getLoginedUserInfo().then(res2 => {
										res2.userinfo.dqdwlb = res2.dwinfo.dwlb
										this.$store.commit('moduleGrInfo/setGrInfo', res2);
										uni.showToast({
											title:'开通成功',
											icon:'success',
											duration:1500,
											success: () => {
												uni.navigateBack()
											}
										})
									})
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}else{
					uni.showModal({
						title:'提示',
						content:'请先完善银行卡基本信息',
						success: (res) => {
							if(res.confirm){
								uni.navigateTo({
									url:'/pages/subPackages/grinfo/bkcard'
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}
			}else{
				uni.showModal({
					title:'提示',
					content:'请先完善个人实名信息',
					success: (res) => {
						if(res.confirm){
							uni.navigateTo({
								url:'/pages/subPackages/grinfo/idcard'
							})
						}else{
							uni.navigateBack()
						}
					}
				})
			}
		}
	}
</script>

<style>
</style>