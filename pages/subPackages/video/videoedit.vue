<template>
    <view v-if='ifshow'>
        <view class="uni-padding-wrap uni-common-mt">
            <view class="video-box uni-padding-wrap uni-common-mt">
                <video class='video' id="myVideo" :src="videosrc"
                    @timeupdate='changeVideo' @error="videoErrorCallback"  ></video>
				<view id="draggable-element" :style="{ left: boxleft + 'px' ,top:boxtop+'px'}"  v-if='showtext' class='text-box'>
					<view v-if='showtext' class='text-content'> {{danmuValue}}
					    <view v-if='showtext' class='down-icon' @touchstart="onTouchStart" @touchmove="onTouchMove" @touchend="onTouchEnd"><uni-icons type="circle-filled" size="16" color="#ffffff" /></view>
					</view>
				   
				</view>
            </view>
            <!-- #ifndef MP-ALIPAY -->
            <view class=" input-box">
                <input v-model="danmuValue" class="uni-input" type="text" placeholder="输入文本" />
				<button @click="strinfoshow" >添加</button>
				<button  class='delete' @click="deleteSTR" type='warn' >删除</button>
                
            </view>
			
			<view class="btn">
				<view class="wrap">
					<button class="save-btn" @click="uploadVideo">
						<uni-icons type="download-filled" size="16" color="#ffffff" />保存本地
					</button>
					<!-- <button class="edit-btn" @click="canvasFn">
						<uni-icons type="checkbox-filled" size="16" color="#ffffff" />编辑文字
					</button> -->
					<button class="share-btn" open-type="share">
						<uni-icons type="redo-filled" size="16" color="#ffffff" />分享好友
					</button>
				</view>
				<!-- <canvas style="width: 100vw; height: 100vh;" canvas-id="firstCanvas" id="firstCanvas"></canvas> -->
			</view>
		
			
			
			
			<color-select ref="colorSelect" @changeColor="getColor" :initColor="rgb" />
            <!-- #endif -->
        </view>
    </view>
</template>

<script>

export default {
	
    data() {
        return {
            src: '',
            
			uColor:true,
            danmuValue: '',
			showtext:false,
			
			//拖曳功能开始点
			initialX:null,
			initialY:null,
			initialLeft:50,
			initialTop:50,
			
			boxleft:50,
			boxtop:50,
			
			rgb:'#000000',
			videosrc:',',
			ifshow:false,
        }
    },
	async onLoad(option) {
		
		//获取详情
		await this.$http.post('/iinew/business/queryAiBusinessInfo',{ywbh:option.ywbh}).then(async res=>{
			this.videosrc = res.zjlj;
			this.ifshow = true
			
		})
		// this.imgurl = option.imgurl
		// console.log(this.imgurl)
		// this.zgmc=option.zgmc
	},
    onReady: function(res) {
        // #ifndef MP-ALIPAY
        this.videoContext = uni.createVideoContext('myVideo')
        // #endif
    },
    methods: {
		openColor(){
		        this.$refs.colorSelect.open() 
		    },
		getColor(e){
			
			this.rgb = e
		},
		
		deleteSTR(){
			this.danmuValue = ''
			this.showtext = false
		},
        strinfoshow: function() {
			this.showtext = true
           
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
			
			console.log(e)
		},
		
		//拖曳功能开始点
		onTouchStart(event) {
		  // 记录初始位置信息
		  this.initialX = event.changedTouches[0].clientX;
		  this.initialY = event.changedTouches[0].clientY;
		  
		  // 获取被拖动元素的起始位置
		  const elementRect = uni.createSelectorQuery().select('#draggable-element').boundingClientRect();
		  elementRect.exec((res) => {
		    if (res && res[0]) {
		      this.initialLeft = res[0].left;
		      this.initialTop = res[0].top;
		    }
		  });
		},
		onTouchMove(event) {
		  // 计算移动距离
		  const moveX = event.changedTouches[0].clientX - this.initialX;
		  const moveY = event.changedTouches[0].clientY - this.initialY;
		  
		  const newLeft = this.initialLeft + moveX;
		  const newTop = this.initialTop + moveY;
		  
		  this.boxleft = newLeft
		  this.boxtop = newTop
		  // 设置被拖动元素的最新位置
		  //this.initialLeft = newLeft
		  //this.initialTop = newTop
		  // 更新被拖动元素的位置
		 },
		onTouchEnd(){
			this.initialX=null
			this.initialY=null
			this.initialLeft = 0
			this.initialTop = 0
			
		},
		uploadVideo() {
			uni.showLoading();
			const downloadTask = uni.downloadFile({
				// 视频路径 测试视频demo时长有1分钟
				url: this.videosrc,
				success: res => {
					if (res.statusCode === 200) {
						// 视频保存到手机相册
						uni.saveVideoToPhotosAlbum({
							filePath: res.tempFilePath,
							success: function() {
								uni.hideLoading();
								uni.showToast({
									title: '保存成功',
									icon: 'none'
								});
							},
							fail: function() {
								uni.hideLoading();
								uni.showToast({
									title: '保存失败，请稍后重试',
									icon: 'none'
								});
							}
						});
					}
				}
			});
			// 下载进度监听
			downloadTask.onProgressUpdate(res => {
				console.log('下载进度' + res.progress);
				console.log('已经下载的数据长度' + res.totalBytesWritten);
				console.log('预期需要下载的数据总长度' + res.totalBytesExpectedToWrite);
			});
		},
    }
}
</script>

<style lang="scss" scoped>
.btn{
	position: fixed;
	bottom: 36px;
	width: 100%;
	.wrap{
		display: flex;
		justify-content: space-around;
		width: 100%;
		.save-btn{
			width: 100px;
			text-align: center;
			line-height: 44px;
			height: 44px;
			border-radius: 22px;
			background-color: #4baffe;
			color: #fff;
			font-weight: 400;
			font-size: 14px;
		}
		.edit-btn{
			width: 100px;
			text-align: center;
			line-height: 44px;
			height: 44px;
			border-radius: 22px;
			background-color: #f0ad4e;
			color: #fff;
			font-weight: 400;
			font-size: 14px;
		}
		.share-btn{
			width: 100px;
			text-align: center;
			line-height: 44px;
			height: 44px;
			border-radius: 22px;
			background-color: #4cd964;
			color: #fff;
			font-weight: 400;
			font-size: 14px;
		}
	}
}
.video-box{
	width: 100vw;
	position: relative;
	.video{
		width: 100vw;
		height: 100vh;
	}
	.text-box{
		position: absolute;
		left: 50px;
		top:20px;
		z-index:1000;
		color: red;
		border: 1px solid #3e3e3e;
		padding: 10rpx;
		min-width: 200rpx;
		.text-content{
			position: relative;
			width: 100%;
			height: 100%;
		}
	}
}
.test-v{
	margin-top:20px;
}

.input-box{
	height: 10vh;
	width: 100vw;
	display: flex;
	align-items: center;
	padding-left: 20rpx;
	padding-right: 20rpx;
	background: #ffffff;
	box-sizing: border-box;
	input{
		border: none;
		background: #f6f7f9;
		width: 200px;
		height: 32px;
		border-radius: 20px;
		padding-left: 10rpx;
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
.down-icon{
	background: #000000;
	width: 40rpx;
	height: 40rpx;
	position: absolute;
	bottom: -30rpx;
	right: -30rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	
}
.delete{
	background: #e64340 !important;
	border-color:#e64340 !important;
}



.video-image{
	padding-left: 40rpx;
	margin-top: 20rpx;
	display: flex;
	align-items: center;
	.video-input-title{
		font-size:32rpx;
		color: #0b0b0b;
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
