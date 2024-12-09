<template>
	<view class="main" style="padding: 0 12px;">
		<uni-section title="请录入需要提取的金额" type="line" subTitle="当前收款金额:xxx元">
			<uni-easyinput class="uni-mt-5" trim="all" placeholder="请输入提取金额"></uni-easyinput>
		</uni-section>
		<uni-section title="请上传发票" type="line">
			<view class="example-body">
				<uni-file-picker limit="1" title="发票金额需与提取金额保持一致"></uni-file-picker>
			</view>
		</uni-section>
		<button style="margin-top: 16px;" type="primary" @click="submit">提交申请</button>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="" style="text-align: center;height: 36px;font-size: 18px;color: orange;line-height: 36px;width: 100%;">
					请确认账户信息
				</view>
				<uni-section title="收款账户信息" type="line">
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">单位名称:成都弗里得科技有限公司</view>
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">收款银行:中国工商银行</view>
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">收款账户:4402245509100124801</view>
				</uni-section>
				<uni-section title="付款账户信息" type="line">
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">单位名称:北京认知智能科技有限公司</view>
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">付款银行:北京华威银行</view>
					<view class="" style="margin-left: 16px;height: 36px;font-size: 16px;line-height: 36px;width: 100%;">付款账户:634186468</view>
				</uni-section>
				<view class="" style="width: 100%;display: flex;justify-content: space-around;margin-top: 16px;margin-bottom: 16px;">
					<button type="warn" style="width: 40%;">取消</button>
					<button type="primary" style="width: 40%;">确认</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				
			}
		},
		methods:{
			submit(){
				// 如果没有记录，表示首次打开
				this.$refs.popup.open('center')
			}
		}
	}
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style  lang="scss" scoped>
		.example-body {
			padding: 10px;
			padding-top: 0;
		}
		.popup-content-container {
					width: 92vw;
					height: auto;
					min-width: 300px;
					max-width: 600px;
					margin-top: -3vh;
					overflow: hidden;
					box-sizing: border-box;
					border-radius: 4px;
					display: flex;
					flex-direction: column;
					justify-content: flex-start;
					align-items: flex-start;
					background-color: #fff;
				}
</style>