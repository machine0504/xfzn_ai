<template>
	<view class="voice-views">
		<view class="voice-line-wrap" :style="{ '--line-height': lineHeight, '--line-start-color': lineStartColor, '--line-end-color': lineEndColor }">
			<view class="voice-line one" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line two" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line three" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line four" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line five" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line six" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line seven" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line six" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line five" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line four" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line three" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line two" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line one" :class="{'running':isPlay,'paused':!isPlay}"></view>
		</view>
		<view class="voice-btns">
			<template v-if="canPlay">
				<view :style="{ '--line-height': lineHeight}" class="voice-play-btn" v-if="!isPlay">
					<image class="voice-play-img play-icon" mode="scaleToFill" :src="playIcon" @click="playFn"/></image>
				</view>
				<view :style="{ '--line-height': lineHeight}" class="voice-play-btn" v-else>
					<image class="voice-play-img pause-icon" mode="scaleToFill" :src="pauseIcon" @click="pauseFn"/></image>
				</view>
				<view style="font-size: 14px;line-height: 20px;height: 20px;margin-top: 2px;" :style="{'color':isPlay?'#4cd964':'#dd524d'}">
					{{currentTime}}
				</view>	
			</template>
			<template v-if="errStr">
				<view :style="{ '--line-height': lineHeight}" class="voice-play-btn">
					<image class="voice-play-img play-icon" mode="scaleToFill" :src="playIcon"/></image>
				</view>
				<view style="font-size: 14px;line-height: 20px;height: 20px;margin-top: 2px;color:#dd524d">
					{{errStr}}
				</view>	
			</template>
		</view>
		<view class="voice-line-wrap" :style="{ '--line-height': lineHeight, '--line-start-color': lineStartColor, '--line-end-color': lineEndColor }">
			<view class="voice-line one" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line two" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line three" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line four" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line five" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line six" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line seven" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line six" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line five" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line four" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line three" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line two" :class="{'running':isPlay,'paused':!isPlay}"></view>
			<view class="voice-line one" :class="{'running':isPlay,'paused':!isPlay}"></view>
		</view>
	</view>
</template>

<script>
export default {
	props:{
		lineHeight: {
		  type: String,
		  default: '40px'
		},
		lineStartColor: {
		  type: String,
		  default: '#f0ad4e'
		},
		lineEndColor: {
		  type: String,
		  default: '#4baffe'
		},
		playIcon: {
		  type: String,
		  default: require('@/static/red-audio-play.png')
		},
		pauseIcon: {
		  type: String,
		  default: require('@/static/red-audio-pause.png')
		},
	},
	data() {
		return {
			isPlay:false,
			canPlay:false,
			audioContext:null,
			voiceSrc:'',
			currentTime:'',
			errStr:''
		};
	},
	destroyed () {
		this.destroyFn();
	},
	methods:{
		playFn(){
			if(this.audioContext){
				this.audioContext.play()
			}
		},
		pauseFn(){
			if(this.audioContext){
				this.audioContext.pause()
			}
		},
		stopFn(){
			if(this.audioContext){
				this.audioContext.stop()
			}
		},
		destroyFn(){
			if(this.audioContext){
				this.audioContext.destroy()
			} 
		},
		//初始化
		async init(){
			this.canPlay = false;
			this.isPlay =false;
			this.audioContext = await uni.createInnerAudioContext();
			this.audioContext.autoplay = false;
			this.audioContext.src = this.voiceSrc;
			this.currentTime = '';
			console.log('播放的数据:',this.voiceSrc)
			this.audioContext.onCanplay(async () => {
				console.log('可以播放');
				this.canPlay = true;
			});
			this.audioContext.onPlay(async () => {
			  console.log('开始播放');
				this.isPlay = true;
			});
			this.audioContext.onPause(async () => {
			  console.log('暂停播放',this.audioContext);
				this.isPlay = false;
			});
			this.audioContext.onStop(async () => {
			  console.log('停止播放');
				this.isPlay = false;
			});
			this.audioContext.onEnded(async () => {
			  console.log('播放结束');
				await this.init();
			});
			this.audioContext.onTimeUpdate(async () => {
			  console.log('更新进度');
				this.currentTime = this.dateFormart(this.audioContext.currentTime)
			});
			this.audioContext.onError(async (res) => {
				this.errStr = '加载错误';
				console.log('出现错误:',`${res.errMsg}-${res.errCode}`);
			});
		},
		// 处理时间格式(总时长装换时分秒)
		dateFormart (value) {
		  value = Number(value).toFixed(0)
		  let hour = Math.floor(value / 3600)
		  let minute = Math.floor((value - hour * 3600) / 60)
		  let second = value - hour * 3600 - minute * 60
		  hour = hour < 10 ? `0${hour}` : hour
		  minute = minute < 10 ? `0${minute}` : minute
		  second = second < 10 ? `0${Math.floor(second)}` : Math.floor(second)
		  return `${minute}:${second}`
		}
	}
};
</script>

<style lang="scss" scoped>
.voice-views{
	display: flex;
	justify-content: center;
	align-items: center;
	.voice-line-wrap{
		min-width: 80px;
		padding-bottom: 22px;
	}
	.voice-btns{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.voice-play-btn{
			width:  var(--line-height);
			height:  var(--line-height);
			margin: 0 20px;
			.voice-play-img{
				width: 100%;
				height: 100%;
			}
		}
	}
}
.voice-line-wrap {
	display: flex;
	align-items: center;
	.voice-line {
		width: 3px;
		height: var(--line-height);
		border-radius: 2px;
		margin: 0 3px;
		transform: scale(1, 0.3);
		background-color: var(--line-start-color);
		&:nth-child(2n){
			background-color: var(--line-end-color);
		}
		&.running{
			animation-play-state: running !important;
		}
		&.paused{
			animation-play-state: paused !important;
		}
	}

	.one {
		animation: wave 0.4s 1s linear infinite alternate;
	}
	.two {
		animation: wave 0.4s 0.9s linear infinite alternate;
	}
	.three {
		animation: wave 0.4s 0.8s linear infinite alternate;
	}
	.four {
		animation: wave 0.4s 0.7s linear infinite alternate;
	}
	.five {
		animation: wave 0.4s 0.6s linear infinite alternate;
	}
	.six {
		animation: wave 0.4s 0.5s linear infinite alternate;
	}
	.seven {
		animation: wave 0.4s linear infinite alternate;
	}
}

@keyframes wave {
	0% {
		transform: scale(1, 0.3);
		background-color: var(--line-start-color);
	}
	100% {
		transform: scale(1, 1);
		background-color: var(--line-end-color);
	}
}
</style>
