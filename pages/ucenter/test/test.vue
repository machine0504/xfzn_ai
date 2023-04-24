<template>
	<view class="container">
<!-- 		<button @tap="startRecord">开始录音</button>
		<button @tap="endRecord">停止录音</button>
		<button @tap="playVoice">播放录音</button> -->
		<wave :canvasId="'myWaveCanvas'"></wave>
	</view>
</template>

<script>
	// #ifdef MP-WEIXIN
	const recorderManager = uni.getRecorderManager()
	const innerAudioContext = uni.createInnerAudioContext();
	innerAudioContext.autoplay = true;
	// #endif
	import Wave from './components/wave.vue';
	export default {
		data() {
			return {
				voicePath:'',
			}
		},
		//监听页面滚动
		onPageScroll(e){
		},
		onLoad(option) {
			recorderManager.onStop(res=> {
				console.log('recorder stop' + JSON.stringify(res));
				this.voicePath = res.tempFilePath;
			});
		},
		onShow() {

		},
		onUnload() {

		},
		components:{
			Wave
		},
		async created() {
			
		},
		watch:{

		},
		
		onReachBottom() {

		},
		methods: {
			startRecord(){
				const recordOptions = {
				  duration: 10000,
				  sampleRate: 16000,
				  numberOfChannels: 1,
				  encodeBitRate: 96000,
				  format: 'mp3',
				  frameSize: 50
				};
				recorderManager.start(recordOptions);
			},
			endRecord(){
				recorderManager.stop();
			},
			playVoice(){
				console.log('播放录音');
				if (this.voicePath) {
					innerAudioContext.src = this.voicePath;
					innerAudioContext.play();
				}
			},
		}
	}
</script>
<style>
.container {
  width: 100vw;
  height: 100vh;
  background-color: #1AAD19;
}
</style>

