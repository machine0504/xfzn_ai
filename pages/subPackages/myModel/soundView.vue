<template>
	<view>
		<template >
			<web-view ref="webViews" src="https://www.fangwinwin.com.cn/rzzn.html" @message="handleMessage" allow="camera *;" append="no"></web-view>
		</template>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			handleMessage(e){
				console.log('接收到的消息：' + JSON.parse(e.detail.data));
			}
		}
	}
</script>

<style>

</style>
