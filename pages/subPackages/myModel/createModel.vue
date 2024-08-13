<template>
	<view class="model-page">
		<view class='upload'>
			
			<view v-if='querylist.length<1' class='split_box'></view>
			<view  v-if='querylist.length<1' class='model-list-title'>待创建的数据分类</view>
			<!-- <view v-if='querylist.length<2' class='upload-item'>
				<view class='upload-item-title'>请上传分类{{type}}</view>
				<view @click='create' class='upload-item-button'>
					<view class='upload-item-icon'>
						<image src="../../../static/upload.svg" mode="scaleToFill" style="width: 60rpx;height: 60rpx;">
						</image>
					</view>
					<view class='upload-item-text'>点击上传分类{{type}}
						<text v-if="ywxlxh == '30010121'">|支持图片格式:JPG,PNG</text>
						<text v-if="ywxlxh == '30010122'">单个音频时长不要超过5秒</text>
						<text v-if="ywxlxh == '30010123'">|支持视频格式:MP4,AVI</text>
						<text v-if="ywxlxh == '30010120'">|支持文档格式:DOC,DOCX,WPS,TXT</text>
					</view>
					<view class='upload-item-text-two'>
						 <text class='importFont'>提示:数量越多效果越好</text>
					</view>
				</view>
				<view class='model-table-button'>
					<view class='upload-bottom-text'>
						上传数据量:0
					</view>
				</view>
			</view> -->
			
			<view v-if='querylist.length<1' class='upload-item'>
				<view class='upload-item-title'>请创建初始分类{{type}}</view>
				<view @click='create' class='upload-item-button'>
					<view class='upload-item-icon'>
						<image src="../../../static/upload.svg" mode="scaleToFill" style="width: 60rpx;height: 60rpx;">
						</image>
					</view>
					<view class='upload-item-text'>点击上传分类{{type}}
						<text v-if="ywxlxh == '30010121'">|支持图片格式:JPG,PNG</text>
						<!-- <text v-if="ywxlxh == '30010122'">|单个音频时长不要超过5秒</text> -->
						<text v-if="ywxlxh == '30010123'">|支持视频格式:MP4,AVI</text>
						<text v-if="ywxlxh == '30010120'">|支持文档格式:DOC,DOCX,WPS,TXT</text>
					</view>
					<view class='upload-item-text-two'>
						 <text class='importFont'>提示:数量越多效果越好</text>
					</view>
				</view>
				<view class='model-table-button'>
					<view class='upload-bottom-text'>
						上传数据量:0
					</view>
					<!-- <view class='model-button-delete'>删除</view> -->
				</view>
			</view>
			<view class='split_box' v-if='querylist.length>0&&querylist.length<2'></view>
			<view class='model-list-title' v-if='querylist.length>0'>已创建的数据分类</view>
			
			<view v-for='item in querylist' :key="item.zgxh" class='upload-item'>
				<view class='upload-item-title'>分类名称:{{item.zgmc}}</view>
				<view @click='uploadFILE(item)' class='upload-item-button'>
					<view class='upload-item-icon'>
						<image src="../../../static/upload.svg" mode="scaleToFill" style="width: 60rpx;height: 60rpx;">
						</image>
					</view>
					<view class='upload-item-text'>点击上传分类{{type}}
						<text v-if="ywxlxh == '30010121'">|支持图片格式:JPG,PNG</text>
						<!-- <text v-if="ywxlxh == '30010122'">|单个音频时长不要超过5秒</text> -->
						<text v-if="ywxlxh == '30010123'">|支持视频格式:MP4,AVI</text>
						<text v-if="ywxlxh == '30010120'">|支持文档格式:DOC,DOCX,WPS,TXT</text>
					</view>
					<view class='upload-item-text-two'>
						 <text class='importFont'>提示:数量越多效果越好</text>
					</view>
				</view>
				<view class='model-table-button'>
					<view class='upload-bottom-text'>
						上传数据量:{{item.datalist}}
					</view>
					<view class='model-button-query' @click='queryImgList(item)'>查看</view>
					<!-- <view class='model-button-delete'>删除</view> -->
				</view>
			</view>
			<view  class='add-but' @click="addDataList">添加更多分类
			    <image src="../../../static/add.svg" mode="scaleToFill" style="width: 32rpx;height: 32rpx;">
				</image>
			</view>
			
		</view>
		<view class='video-bottom-button'>
			<button @click='start'>开始训练</button>
		</view>
		<uni-popup ref="ModelInput" type="dialog">
		    <uni-popup-dialog ref="inputClose2"  mode="input" title="数据分类名称" 
		    	:value="dataname" placeholder="请输入数据分类名称" @confirm="ModelConfirm"></uni-popup-dialog>
		</uni-popup>
		
		<uni-popup ref="dialogInput" type="dialog">
		    <uni-popup-dialog ref="inputClose1"  mode="input" title="数据分类名称" :value="dataname"
		    	placeholder="请输入数据分类名称" @confirm="addInputConfirm"></uni-popup-dialog>
		</uni-popup>
	</view>
</template>

<script>
	import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
	import  newUploadList  from '../../../common/newUploadList.js';
	export default {
		components: {
			uniPopupDialog
		},
		data() {
			return {
				type:'图片',
				fzmc:'',
				ywbh:null,
				ywxlxh:null,
				querylist:[],
				dataname:'',
			}
		},
		onLoad(option) {
			this.ywxlxh=option.ywxlxh
			if(this.ywxlxh == '30010121'){
				this.type = '图片'
			}
			if(this.ywxlxh == '30010120'){
				this.type  = '文本'
			}
			if(this.ywxlxh == '30010122'){
				this.type  = '声音'
			}
			if(this.ywxlxh == '30010123'){
				this.type  = '视频'
			}
			if(option.ywbh&&option.ywbh!=null){
				this.ywbh= option.ywbh
				this.queryData()
			}
		},
		
		methods: {
			queryData(){
				this.$http.post('/model/category/query',{ywbh:this.ywbh}).then(res=>{
					this.querylist = res
				})
			},
			addDataList(){
				console.log('1')
				if(this.ywbh==null||this.ywbh==''||this.ywbh==undefined){
					this.$com.showModal('请先创建初始分类!')
					return false
				}
				this.$refs['inputClose1'].val = ''
				this.$refs['dialogInput'].open()
			},
			addInputConfirm(val) {
				if(val==''||val==null||val==undefined){
					return false
				}
				// 关闭窗口后，恢复默认内容
				this.$http.post('/model/category/add',{ywbh:this.ywbh,zgmc:val}).then(wj=>{
					this.$refs['dialogInput'].close()
				    this.queryData()
					
				})
			},
			
			create(){
				this.$refs['inputClose2'].val = ''
				this.$refs['ModelInput'].open()
			},
			
			ModelConfirm(val){
				if(val==''||val==null||val==undefined){
					return false
				}
				let nameStr = val.trim()
				let namelist = []
				this.querylist.forEach(item=>{
					namelist.push(item.zgmc)
				})
				if(namelist.indexOf(nameStr)!=-1){
					this.$com.showModal('分类名称不能相同!')
					return false
				}
				if(this.ywbh==null){
					this.$http.post('/iinew/business/getYwbh',{llywmc:'AI创新新建',ywxlxh:this.ywxlxh}).then(res=>{
						this.ywbh = res.ywbh
						this.$http.post('/model/application/createAppName',{ywbh: this.ywbh,zgmc:this.ywbh+this.type+'应用',zgnr:'暂无'}).then(name=>{
							this.$http.post('/model/category/add',{ywbh:this.ywbh,zgmc:nameStr}).then(async res=>{
								this.dataname = ''
								this.uploadFile(res.zgxh,name)
							})
						})
					})
				}else{
					this.$http.post('/model/category/add',{ywbh:this.ywbh,zgmc:nameStr}).then(async res=>{
						this.dataname = ''
						this.uploadFile(res.zgxh,nameStr)
					})
				}
				
				
			},
			async uploadFile(zgxh,name){
				if(this.ywxlxh == '30010122'){
					newUploadList.changeFile('sound',`zgxh=${zgxh}&ywbh=${this.ywbh}&zgmc=${name}&ywxlxh=${this.ywxlxh}&type=upload`)
					return false
				}
				if(this.ywxlxh == '30010121'){
					await newUploadList.changeFile('img','',9).then(async res=>{
						let Base64List = res
						await this.$api.uploadFile4ModelList({classification:zgxh+'', ywbh:this.ywbh+'',files:Base64List})
						this.queryData()
						this.$com.hideLoading()
					}).catch(e=>{
						this.$com.hideLoading()
					})
				
					
					
				}
			},
			start(){
				//let validate = true
				if(this.querylist.length<2){
					//validate = false
					this.$com.showModal('训练模型至少需要您创建两个数据分类!')
					return false
				}
				// this.querylist.forEach(item=>{
				// 	if(item.datalist<20){
				// 		validate = false
				// 	}
				// })
				// if(!validate){
				// 	this.$com.showModal('每个数据分类下至少需要二十个数据!')
				// 	return false
				// }
				uni.redirectTo({
				  url: `/pages/subPackages/myModel/modelIndex?ywbh=${this.ywbh}&zgmc=${this.ywbh+this.type+'应用'}&ywxlxh=${this.ywxlxh}&isTest=test`,
				})
			},
			queryImgList(item){
				uni.navigateTo({
				  url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}&ywxlxh=${this.ywxlxh}`,
				})
			},
			uploadFILE(item){
				this.uploadFile(item.zgxh,item.zgmc)
			}
		}
	}
</script>

<style  lang="scss" scoped>
.model-page{
	
	background: #ffffff;
	min-height: 100vh;
	padding-bottom: 50rpx;
	padding-top: 30rpx;
}
.upload{
	display: flex;
	flex-direction: column;
	align-items: center;
	
	.upload-item{
		width: 700rpx;
		height: 330rpx;
		 box-shadow: 0 0 8px rgba(0, 0, 0, 0.3);
		background: #ffffff;
		margin-bottom: 20rpx;
		.upload-item-title{
			height: 70rpx;
			font-size: 32rpx;
			color: #000000;
			line-height: 70rpx;
			padding-left: 20rpx;
		}
	    .upload-item-button{
			height: 200rpx;
			background: #f5f6fa;
			padding-top: 40rpx;
			box-sizing: border-box;
			display: flex;
			flex-direction: column;
			align-items: center;
			.upload-item-icon{
				height: 70rpx;
				width: 60rpx;
			}
			.upload-item-text{
				font-size: 28rpx;
				color: #959596;
				margin-bottom: 14rpx;
			}
			.upload-item-text-two{
				font-size: 24rpx;
				color: #6a6b6e;
			}
		}
		
	}
}
.video-bottom-button {
		position: fixed;
		bottom: 100rpx;
		height: 80rpx;
		padding-left: 60rpx;
		padding-right: 60rpx;
		width: 100%;
		box-sizing: border-box;

		button {
			height: 100%;
			width: 100%;
			text-align: center;
			background: #1e80ff;
			border-radius: 20rpx;
			color: #ffffff;
			font-size: 28rpx;
			line-height: 80rpx;
			letter-spacing: 2rpx;
		}
}
	
.model-table-button{
		height: 60rpx;
		padding-right: 20rpx;
		padding-left: 20rpx;
		box-sizing: border-box;
		.upload-bottom-text{
			float: left;
			height: 60rpx;
			line-height: 60rpx;
			color:#000000;
			font-size: 28rpx;
		}
		.model-button-query{
			width: 60rpx;
			text-align: center;
			height: 70rpx;
			line-height: 70rpx;
			color: #33aef3;
			font-size: 28rpx;
			float: right;
		}
		.model-button-delete{
			width: 60rpx;
			text-align: center;
			height: 100%;
			line-height: 100%;
			color: #f56c6c;
			font-size: 24rpx;
			float: right;
		}
}
.add-but{
	font-size: 32rpx;
	margin-top: 20rpx;
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #3b86fd;
}
.importFont{
	color: #880E4F;
}
.model-list-title {
		font-size: 32rpx;
		color: #1d212d;
		text-align: left;
		margin-bottom: 20rpx;
		padding-left: 38rpx;
		padding-right: 38rpx;
		
		font-weight: 500;
        box-sizing: border-box;
        width: 100%;
	}
	.split_box {
		height: 18rpx;
		background: #f2f3f5;
		 width: 100%;
		 margin-bottom: 20rpx;
	}
</style>
