<template>
	<view  class='model-page'  >
		<view class='label-title'>待标记数据</view>
		<scroll-view   scroll-y="true" class="scroll-Y" 
							 @scroll="onScrollToLower">
		<!-- <view class='model-title'>{{zgmc}}</view> -->
			<view  class='video-image'>
				<view class='video-image-file'>
					<view  v-for='(item,index) in imglist' :key='item.wjmc' class='imgage-list-item'>
						<view class='click-box' @click='showVide(item)'></view>
						<video  :src="item.zjlj" >
						</video>
						<view @click='checkDataClick(item)' :class="{'showCheck':checkData.indexOf(item.wjbm)>=0}" class='check-box'>
						    <image v-if="checkData.indexOf(item.wjbm)>=0" src="../../../static/gougou.svg" mode="scaleToFill" style="width: 30rpx;height: 30rpx;">
						    </image>
						</view>
					</view>
				</view>
				
			</view>
		</scroll-view>
		<div class='label-line-box'>
			<view class='label-line'></view>
		</div>
		
		<view class='label-button'>
			<view @click='showLabelClick(item)' :class="{'showLabel':item.zgxh == activeLabel.zgxh}" class='label-button-text' v-for="item in datalist" :key='item.zgmc'>{{item.zgmc}}</view>
		</view>
		<view class='video-bottom-button'>
			<button @click="submit">标注</button>
		</view>
		
		<uni-popup ref="popup" @close="closePopup">
			<view class="popup-content">
				<view class='popup-video'>
					<video  :src="showVideo.zjlj" >
					</video>
				</view>
				<view class='popup-button'>
					<button @click="closePopup">关闭</button>
				</view>
			</view>
		</uni-popup>
	</view>
	
</template>

<script>
	import  newUploadList  from '../../../common/newUploadList.js';
	import freeAudio from '@/components/chengpeng-audio/free-audio.vue'
	export default {
		components: {freeAudio},
		data() {
			return {
				imglist:[],
				ywbh:null,
				zgxh:null,
				zgmc:null,
				pageNum:1,
				pageSize:20,
				ToLower:false,
				ywxlxh:null,
				type:'图片',
				LoadNumber:0,
				datalist:[],
				checkData:[],
				activeLabel:{},
				
				showVideo:{},
			}
		},
		onLoad(option) {
			if(option.ywbh&&option.ywbh!=null){
				this.ywbh= option.ywbh
				this.init()
			}
		},
		methods: {
			closePopup() {
				this.showVideo = {}
				this.$refs.popup.close();
			},
			showVide(item){
				this.showVideo = item
				this.$refs.popup.open();
				
			},
			checkDataClick(item){
				if(this.checkData.indexOf(item.wjbm)>=0){
					this.checkData = this.checkData.filter(bm => bm !== item.wjbm)
				}else{
					this.checkData.push(item.wjbm)
				}
			},
			showLabelClick(item){
				console.log(item)
				this.activeLabel = item
			},
			init(){
				this.pageNum = 1
				this.$http.post('/model/category/query',{ywbh:this.ywbh}).then(res=>{
					this.datalist = res
				})
				this.$http.post('/iinew/file/queryAppFile',{pageNum:this.pageNum,pageSize:this.pageSize,ywbh:this.ywbh,shm:''}).then(res=>{
					this.imglist = res
				})
			},
			
				
			onScrollToLower(e){
				if(this.ToLower){
					uni.showLoading({ })
					this.ToLower = false
					this.pageNum = this.pageNum + 1
					this.$http.post('/iinew/file/queryAppFile',{pageNum:this.pageNum,pageSize:this.pageSize,ywbh:this.ywbh,shm:this.zgxh}).then(res=>{
						this.ToLower = true
						this.imglist = [...this.imglist,...res]
						this.ToLower = false
						
					})
				
				}
			},
			
			submit(){
				if(this.checkData.length<1){
					this.$com.showModal('请至少选中一个数据!')
					return false
				}
				if(!(this.activeLabel&&this.activeLabel.zgmc)){
					this.$com.showModal('请选中你需要标记的分类!')
					return false
				}
				let str = `确定将选中数据标注为${this.activeLabel.zgmc}分类`
				let CheckList = []
				let CheckListWjxh = []
				this.imglist.forEach(data=>{
					this.checkData.forEach(item=>{
						if(item == data.wjbm){
							CheckList.push({
								wjbm:data.wjbm,
								wjmc:data.wjmc,
								zjlj:data.zjlj,
								wjxh:data.wjxh,
							})
							CheckListWjxh.push(data.wjxh)
						}
					})
				})
				uni.showModal({
					title:'提示',
					content:str,
					cancelText:'取消',
					confirmText:'确定',
					success: (res) => {
						if(res.confirm){
							let grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
							// this.$http.post('/iinew/file/addAppFile',{ywbh:this.ywbh,grxh:grInfo.grxh,shm:this.activeLabel.zgxh,files:CheckList}).then(res=>{
							// 	this.$com.showModal('标记成功!')
							// 	this.init()
							// })
							this.$http.post('/business/camera/video2audio',{ywbh:this.ywbh,wjxh:CheckListWjxh,tags:this.activeLabel.zgxh}).then(res=>{
							 	this.$com.showModal('标记成功!')
							 	this.init()
							 })
						}else{
							
						}
					}
				})
				
			},
				
		}
	}
</script>

<style lang="scss" scoped>
.model-page{
	
	background: #ffffff;
	height: 100vh;
	
	overflow: hidden;
}

.label-line-box{
	padding-left: 22rpx;
	padding-right: 25rpx;
}
.label-line{
	width: 100%;
	height: 1px;
	background: #e0e0e0;
}
.label-title{
	padding-left: 22rpx;
	height: 60rpx;
	line-height: 60rpx;
	font-size: 18px;
	color: #181818;
	font-weight: bold;
	padding-right: 20rpx;
}
.label-button{
	display: flex;
	height: 20vh;
	width: 100%;
	padding-left: 22rpx;
	padding-right: 28rpx;
	flex-wrap: wrap;
	margin-top: 20rpx;
	.label-button-text{
		padding-left: 10rpx;
		padding-right: 10rpx;
		border-radius: 15rpx;
		height: 56rpx;
		height: 28px;
		 background: #e0e0e0;
		line-height: 28px;
		text-align: center;
		color: #000000;
		font-size: 28rpx;
		margin-right: 10px;
	}
}
.showLabel{
	background: #0166ff !important;
	color: #ffffff !important;
}
.video-image {
		padding-left: 22rpx;
		padding-right: 22rpx;
		margin-top: 20rpx;
		.imgage-list-item {
			width: 226rpx;
			height: 226rpx;
			background: #f5f6fa;
			margin-right: 11rpx;
			margin-bottom: 10rpx;
			position: relative;
		    box-sizing: border-box;
			video {
				width: 100%;
				height: 100%;
			}
			video{
				width: 100%;
				height: 100%;
			}
		
		}
}
.check-box{
	position: absolute;
	bottom: 20rpx;
	right: 20rpx;
	height: 40rpx;
	width: 40rpx;
	border: 1rpx solide #e0e0e0;
	background-color: rgba(255, 255, 255, 0.3);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 30;
}
.showCheck{
	background: #3b86fd;
	border: 1rpx solide #3b86fd;
}
.video-image-file {
			padding-top: 10rpx;
			padding-bottom: 28rpx;
			width: 100%;
			margin-top: 20rpx;
			border-radius: 10rpx;
			color: #000000;
			font-size: 22rpx;
			display: flex;
			flex-wrap: wrap;}
			
.video-bottom-button {
		position: fixed;
		bottom: 100rpx;
		height: 80rpx;
		
		width: 100%;
		box-sizing: border-box;
		justify-content: center;
        display: flex;
		align-items: center;
		button {
			height: 100%;
			width: 600rpx;
			text-align: center;
			background: #568dea;
			border-radius: 20rpx;
			color: #ffffff;
			font-size: 28rpx;
			line-height: 80rpx;
			letter-spacing: 2rpx;
		}
}
.scroll-Y{
	height: 50vh;
	padding-bottom: 50rpx;
}
.label-button{
	height: 20vh;
}
.add-but{
	font-size: 32rpx;
	
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #3b86fd;
}
.click-box{
	position: absolute;
	width: 100%;
	height: 100%;
	left: 0px;
	top: 0px;
	z-index: 10;
}
.popup-content{
	background-color: #fff;
	width: 300px;
	height: 300px;
	border-radius: 15px;
	padding: 10px;
	margin-top: -50%;
	.popup-video{
		height: 200px;
		background-color: #fff;
		width: 100%;
	}
	.popup-button{
		height: 30px;
		width: 100%;
		padding-left: 80px;
		padding-right: 80px;
		box-sizing: border-box;
		margin-top: 45px;
		button{
			background: #1e80ff;
			color: #ffffff;
		}
	}
}
</style>
