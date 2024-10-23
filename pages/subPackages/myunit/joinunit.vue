<template>
	<view class="main">
<!-- 		<view class="">
			是否加入{{dwqch}}?
		</view>
		<view class="">
			<button>否</button>
		</view> -->
	</view>
</template>

<script>
	export default{
		data(){
			return{
				joindwqch:'',
				joindwxh:'',
				grInfo:null
			}
		},
		onLoad(option) {
			if(option.dwxh){
				this.joindwxh=option.dwxh
			}
			if(option.dwqch){
				this.joindwqch=option.dwqch
			}
		},
		async onReady() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.smrz==0) {
				uni.showModal({
					title: '提示',
					content: '请先实名,完善个人信息,再加入!',
					showCancel: false,
					success: (res) => {
						if (res.confirm) {
							uni.navigateTo({
								url: '/pages/subPackages/grinfo/idcard'
							})
						}
					}
				})
			}else{
				await uni.showModal({
					title:'提示',
					content:`是否加入${this.joindwqch}?`,
					cancelText:'否',
					confirmText:'是',
					success: async (res) => {
						if(res.confirm){
							await this.$http.post('/zt/dw/inviteToDw',{
								dwxh:this.joindwxh,
								grxh:this.grInfo.grxh
							}).then(async res1=>{
							  await this.$http.post('/zt/dw/changeNewDw',res1).then(async res2=>{
								  //保存token
								  await this.$store.commit('moduleLogin/setToken', res2.token);
								  await this.$store.commit('moduleLogin/setLogin', true);
								  await this.$api.getLoginedUserInfo().then(async res3 => {
								  	res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
								  	await this.$store.commit('moduleGrInfo/setGrInfo', res3);
								  	uni.showModal({
								  		title:'提示',
								  		content:'单位加入成功!',
								  		showCancel:false,
								  		success: (res4) => {
								  			uni.switchTab({
								  				url:'/pages/index/index'
								  			})
								  		}
								  	})
							  })
							})
							})
						}else{
							uni.switchTab({
								url:'/pages/index/index'
							})
						}
					}
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
	.main{
		padding: 16px;
	}
</style>