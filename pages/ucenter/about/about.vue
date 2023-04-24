<template>
	<view class="about">
		<view class="box">
			<image class="logoImg" :src="logo"></image>
			<text class="tip">Version 1.0.0</text>
			<text class="tip">北京认知智能科技有限公司,成立于2021年,位于北京市,是一家以从事科技推广和应用服务业为主的企业</text>
		</view>
		<view class="copyright">
			<view class="agreement-box" v-for="(agreement,index) in agreements" :key="index">
				<text class="agreement" @click="navigateTo(agreement)">《{{agreement.title}}》</text>
				<text class="hint" v-if="agreements.length-1>index">{{$t('about.and')}}</text>
			</view>
			<text class="hint">Copyright © {{year}}</text>
			<text class="hint">北京认知智能科技有限公司</text>
		</view>
	</view>
</template>
<script>
	import uniIdPagesConfig from '@/uni_modules/uni-id-pages/config.js';
	export default {
		computed: {
			agreements() {
				if(!uniIdPagesConfig.agreements){
					return []
				}
				let {serviceUrl,privacyUrl} = uniIdPagesConfig.agreements
				return [
					{
						url:serviceUrl,
						title:"用户服务协议"
					},
					{
						url:privacyUrl,
						title:"隐私政策条款"
					}
				]
			}
		},
		data() {
			return {
				logo:require('../../../static/uni-center/renzhizhineng.png'),
				yaer:''
			};
		},
		created() {
			console.log(6555222,this.about)
			this.year = (new Date).getFullYear()
		},
		methods: {
			navigateTo({
				url,
				title
			}) {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/common/webview/webview?url=' + url + '&title=' + title,
					success: res => {},
					fail: () => {},
					complete: () => {}
				});
			}
		}
	}
</script>
<style lang="scss" scoped>
	/* #ifndef APP-NVUE */
	view{
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
	}
	/* #endif */
	.about {
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.box {
		margin-top: 60px;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.logoImg {
		margin-bottom: 10rpx;
		width: 160rpx;
		height: 160rpx;
		border-radius: 15px;
	}

	.tip {
		text-align: center;
		font-size: 24rpx;
		margin-top: 10px;
		padding: 10rpx;
	}

	.appName {
		margin-top: 20px;
		font-size: 42rpx;
		font-weight: 500;
	}


	.copyright {
		font-size: 32rpx;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		bottom: 20px;
		// left: 0;
		position: fixed;
	}

	.agreement-box {
		justify-content: center;
	}

	.agreement {
		color: #2285ff;
		font-size: 26rpx;
	}

	.hint {
		text-align: center;
		color: #999999;
		font-size: 26rpx;
	}
</style>
