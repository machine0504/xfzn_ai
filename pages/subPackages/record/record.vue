<template>
	<view class="container">
		<uni-section title="请上传录音文件或者点击录音按钮" type="line">
			<view class="example-body">
				<uni-file-picker ref="uploadimg" @select="selectAudio" file-mediatype="all"></uni-file-picker>
			</view>
		</uni-section>
		<view class="bottom">
			<view class="voice-input">
				<view class="wave-wrapper" v-if="isRecording">
					<view class="wave" :style="{animationDelay: index * 0.1 + 's'}" v-for="(item, index) in waves"
						:key="index"></view>
				</view>
				<uni-icons type="mic-filled" size="48" color="#409EFF" @touchend="stopRecording"
					@longpress.stop="toggleRecording"></uni-icons>
			</view>
		</view>
	</view>
</template>

<script>
	// #ifdef MP-WEIXIN
	const recorderManager = uni.getRecorderManager()
	const innerAudioContext = uni.createInnerAudioContext();
	innerAudioContext.autoplay = true;
	// #endif
	export default {
		data() {
			return {
				voicePath: '',
				waves: [1, 2, 3],
				isRecording: false
			};
		},
		onLoad(option) {
			recorderManager.onStop(res => {
				console.log('recorder stop' + JSON.stringify(res));
				this.voicePath = res.tempFilePath;
				this.convertRecordFileToBase64(this.voicePath);
			});
		},
		created() {

		},
		methods: {
			convertRecordFileToBase64(filePath) {
				let that = this;
				uni.getFileSystemManager().readFile({
					filePath: filePath,
					encoding: 'base64',
					success(res) {
						console.log('录音文件转换成功：', res.data);
						// that.http.post('/speechOrc/speechOrc',{
						//  speechBase64:res.data
						// }).then(res1=>{
						//  console.log(res1)
						//  uni.showModal({
						//  	title:res1[0],
						// icon:'none',
						// duration:3000
						//  })
						// })
					},
					fail(err) {
						console.error('录音文件转换失败：', err);
					}
				});
			},
			toggleRecording() {
				this.isRecording = !this.isRecording;
				if (this.isRecording) {
					//抖动效果
					uni.vibrateLong({
						success: function() {
							console.log('success');
						}
					});
					// 开始录音
					this.startRecording();
				}
			},
			startRecording() {
				// 在这里编写开始录音的逻辑
				const recordOptions = {
					duration: 10000,
					sampleRate: 16000,
					numberOfChannels: 1,
					encodeBitRate: 96000,
					format: 'wav',
					frameSize: 50
				};
				recorderManager.start(recordOptions);
			},
			stopRecording() {
				// 在这里编写停止录音的逻辑
				this.isRecording = false
				recorderManager.stop();
			},
			playVoice() {
				console.log('播放录音');
				if (this.voicePath) {
					innerAudioContext.src = this.voicePath;
					innerAudioContext.play();
				}
			},
			selectAudio(e){
				this.voicePath=e.tempFilePaths[0]
				this.convertRecordFileToBase64(this.voicePath);
			}
		}
	};
</script>


<style>
	.container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100%;
	}

	.bottom {
		position: fixed;
		bottom: 32px;
	}

	.voice-input {
		position: relative;
	}

	.wave-wrapper {
		position: absolute;
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.wave {
		width: 0;
		height: 0;
		border-radius: 50%;
		background-color: rgba(64, 158, 255, 0.5);
		position: absolute;
		animation: wave 2s infinite ease-out;
	}
	
	.example-body {
		padding: 10px;
		padding-top: 0;
	}

	@keyframes wave {
		0% {
			width: 0;
			height: 0;
			opacity: 1;
		}

		100% {
			width: 200px;
			height: 200px;
			opacity: 0;
		}
	}
</style>