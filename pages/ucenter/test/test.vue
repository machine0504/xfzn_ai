<template>
	<view class="container">
<!-- 		<button @tap="startRecord">开始录音</button>
		<button @tap="endRecord">停止录音</button> -->
		<button @tap="playVoice">播放录音</button>
		<view class="bottom">
			<view class="voice-input">
				<view class="wave-wrapper" v-if="isRecording">
					<view class="wave" :style="{animationDelay: index * 0.1 + 's'}" v-for="(item, index) in waves" :key="index"></view>
				</view>
				<uni-icons type="mic-filled" size="48" color="#409EFF" @click="toggleRecording" ></uni-icons>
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
			voicePath:'',
            waves: [1, 2, 3],
            isRecording: false
        };
    },
	onLoad(option) {
		recorderManager.onStop(res=> {
			console.log('recorder stop' + JSON.stringify(res));
			this.voicePath = res.tempFilePath;
		});
	},
	created() {

	},
    methods: {
        toggleRecording() {
            this.isRecording = !this.isRecording;
            if (this.isRecording) {
                // 开始录音
                this.startRecording();
            } else {
                // 停止录音
                this.stopRecording();
            }
        },
        startRecording() {
            // 在这里编写开始录音的逻辑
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
        stopRecording() {
            // 在这里编写停止录音的逻辑
			recorderManager.stop();
        },
		// startRecord(){
		// 	const recordOptions = {
		// 	  duration: 10000,
		// 	  sampleRate: 16000,
		// 	  numberOfChannels: 1,
		// 	  encodeBitRate: 96000,
		// 	  format: 'mp3',
		// 	  frameSize: 50
		// 	};
		// 	recorderManager.start(recordOptions);
		// },
		// endRecord(){
		// 	recorderManager.stop();
		// },
		playVoice(){
			console.log('播放录音');
			if (this.voicePath) {
				innerAudioContext.src = this.voicePath;
				innerAudioContext.play();
			}
		},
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
.bottom{
	position: fixed;
	bottom: 0;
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
