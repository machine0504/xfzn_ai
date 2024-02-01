<template>
    <view>
        <view class="uni-padding-wrap uni-common-mt">
            <view class="video-box uni-padding-wrap uni-common-mt">
                <video class='video' id="myVideo" src="http://su.bcebos.com/v1/creative-brain-hd/multimedia/7E98EB49398649D6A794AFD0AB56EB48/creation_1706706673950_280.mp4?authorization=bce-auth-v1/4c51a3f4165641c593d19229a23cbd61/2024-01-31T13:11:16Z/604800//139ad572a0b1e73985d98d15f40cc20add62c500a3cb12695c5a05bf14b8c81b"
                    @timeupdate='changeVideo' @error="videoErrorCallback" :danmu-list="danmuList" enable-danmu danmu-btn controls></video>
				<view v-if='showtext' class='text-box'>aaaaa</view>
            </view>
            <!-- #ifndef MP-ALIPAY -->
            <view class=" input-box">
                <input v-model="danmuValue" class="uni-input" type="text" placeholder="输入文本" />
				<button @click="sendDanmu" >添加</button>
                
            </view>
			<view class="btn-box">
				<view></view>
			</view>
            <!-- #endif -->
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            src: '',
            danmuList: [{
                    text: '第 1s 出现的弹幕',
                    color: '#ff0000',
                    time: 1
                },
                {
                    text: '第 3s 出现的弹幕',
                    color: '#ff00ff',
                    time: 3
                }
            ],
            danmuValue: '',
			showtext:false,
        }
    },
    onReady: function(res) {
        // #ifndef MP-ALIPAY
        this.videoContext = uni.createVideoContext('myVideo')
        // #endif
    },
    methods: {
        sendDanmu: function() {
			this.showtext = true
            this.videoContext.sendDanmu({
                text: this.danmuValue,
                color: this.getRandomColor()
            });
            this.danmuValue = '';
        },
        videoErrorCallback: function(e) {
            uni.showModal({
                content: e.target.errMsg,
                showCancel: false
            })
        },
        getRandomColor: function() {
            const rgb = []
            for (let i = 0; i < 3; ++i) {
                let color = Math.floor(Math.random() * 256).toString(16)
                color = color.length == 1 ? '0' + color : color
                rgb.push(color)
            }
            return '#' + rgb.join('')
        },
		changeVideo(e){
			this.showtext = true
			console.log(e)
		},
    }
}
</script>

<style lang="scss" scoped>
.video-box{
	width: 100vw;
	position: relative;
	.video{
		width: 100vw;
	}
	.text-box{
		position: absolute;
		left: 0px;
		top:20px;
		z-index:1000;
		color: red;
	}
}
.test-v{
	margin-top:20px;
}
.btn-box{
	height: 200px;
	background: #f4f4f4;
	width: 100vw;
}
.input-box{
	height: 40px;
	width: 100vw;
	display: flex;
	align-items: center;
	
	padding-left: 20px;
	padding-right: 20px;
	background: #ffffff;
	box-sizing: border-box;
	input{
		border: none;
		background: #f6f7f9;
		width: 200px;
		height: 32px;
		border-radius: 10px;
		padding-left: 10px;
	}
	button{
		height: 32px;
		width: 68px;
		background: #409eff;
		color: #fff;
		text-align: center;
		border-color: #409eff;
		line-height: 32px;
		font-size: 14px;
		margin: 0px;
		margin-left: 10px;
	}
}
</style>
