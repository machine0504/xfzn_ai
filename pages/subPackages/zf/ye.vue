<template>
	<view class="main" style="padding: 0 12px;">
		<uni-notice-bar v-if="acctStat==1" show-icon text="余额隔天10点左右会划转到您分账的银行卡,然后清零;如遇周末/节假日可能会有延迟,敬请谅解" />
		<view class="start-btn">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">账户余额:{{balanceAmt}}元</view>
			<view class="iconfont" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">
				账户状态:{{acctStat==0?'关闭':acctStat==1?'正常':acctStat==2?'冻结':'销户'}}
			</view>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				acctStat:'',//账户状态0-关闭1-正常2-冻结3-销户
				balanceAmt:'',//账户余额
			}
		},
		onShow() {
			this.$http.get('/model/application/queryAccountBalance').then(res=>{
				console.log(res)
				this.acctStat=res.acctStat
				this.balanceAmt=res.balanceAmt
			})
		}
	}
</script>

<style lang="scss" scoped>
	.start-btn{
		margin-top: 16px;
		width: 100%;
		height: 120px;
		border-radius: 16px;
		background: linear-gradient(135deg, #c7e9fb, #a6defa, #80d4f9, #5bc9f8, #35bef7);
		z-index: 99;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// background-size: 500%;
		// animation: gradientBG 15s linear infinite;
	}
</style>