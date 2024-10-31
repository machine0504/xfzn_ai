<template>
	<view class="page-about">
		<view class="t">
			<view class="bt">{{$com.xcxName()}}</view>
			<view class="img">
				<image style="width: 100%;height: 100%;" lazy-load src="@/static/logo.png" mode="scaleToFill"></image>
			</view>
		</view>
		<view class="b uni-px-8  uni-mt-15">
			<view class="t">
				<uni-list class="fww-list-1">
					<uni-list-item  :rightText="appVersion" :ellipsis="1">
						<template v-slot:body>
							<text class="slot-box slot-text color-666 font-14">版本号</text>
						</template>
					</uni-list-item>
					<uni-list-item :ellipsis="1" link @click="goAgreementFn('yhfwxy')">
						<template v-slot:body>
							<text class="slot-box slot-text color-666 font-14">用户注册服务协议及隐私政策</text>
						</template>
					</uni-list-item>
<!-- 					<uni-list-item :ellipsis="1" link @click="goAgreementFn('zcfwxy')">
						<template v-slot:body>
							<text class="slot-box slot-text color-666 font-14">注册服务协议</text>
						</template>
					</uni-list-item>
					<uni-list-item :ellipsis="1" link @click="goAgreementFn('yszc')">
						<template v-slot:body>
							<text class="slot-box slot-text color-666 font-14">隐私政策</text>
						</template>
					</uni-list-item> -->
				</uni-list>
			</view>
			<view class="b  uni-mt-16">
				<text>Copyright©2023</text>
				<text>北京认知智能科技有限公司 版权所有</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				appVersion:'1.0.0'
			};
		},
		onLoad() {
			this.appVersion = this.$util.ENV.appVersion;
		},
		methods:{
			goAgreementFn(type){
				uni.navigateTo({
					url:`/pages/subPackages/agreement/index?type=${type}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.page-about{
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	padding-top: 30px;
	.t{
		.bt{
			font-size: 22px;
			line-height: 40px;
			display: flex;
			justify-content: center;
			color: #666;
		}
		.img{
			width: 80px;
			height: 80px;
		}
	}
	.b{
		box-sizing: border-box;
		width: 100%;
		.b{
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;
			font-size: 12px;
			color: #999;
		}
	}
}
</style>
