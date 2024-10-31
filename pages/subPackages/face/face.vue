<template>
	<view>
		<template v-if="openWebView">
			<web-view ref="webViews" :src="url" allow="camera *;" append="no" @message="handleMessage" ></web-view>
		</template>
		<template v-if="!openWebView">
			<view class="tip">正在实名认证初始化...</view>
		</template>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				url:'',
				face_token:'',
				openWebView:false,
			};
		},
		onLoad(opt) {
			this.face_token = opt.face_token;
		},
		onReady() {
			this.openWebView = true;
			setTimeout(()=>{
				this.url = `https://www.fangwinwin.com.cn/faceid/lite/do?token=${this.face_token}`;
			},0)			
		},
		methods:{
			async handleMessage(e){
				// uni.navigateTo({
				// 	url:'/pages/subPackages/face/result'
				// })
			},
		}
	}
</script>

<style lang="scss" scoped>
.tip{
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	margin-top: 60px;
}
</style>
