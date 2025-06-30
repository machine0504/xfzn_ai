<template>
	<view class="com-view">
		<scroll-view scroll-y="true" class="scroll-Y" @scrolltolower="lower">
			<view class='upload'>

				<view v-for='item in datalist' :key="item.zgxh" class='upload-item'>
					<view v-if="showUploadFile!='success'" class='showupload'>请等待模型训练完成!</view>
					<view class='upload-item-title'>分类名称:{{item.zgmc}}</view>
					<view @click='changeImg(item)' class='upload-item-button'>
						<view class='upload-item-icon'>
							<image src="../../../static/upload.svg" mode="scaleToFill"
								style="width: 60rpx;height: 60rpx;">
							</image>
						</view>
						<view class='upload-item-text'>点击上传分类
							<text v-if="ywxlxh == '30010121'">图片|</text>
							<text v-if="ywxlxh == '30010122'">音频</text>
							<text v-if="ywxlxh == '30010123'">视频|</text>
							<text v-if="ywxlxh == '30010120'">文档|</text>

							<text v-if="ywxlxh == '30010121'">支持图片格式:JPG,PNG</text>
							<!-- <text v-if="ywxlxh == '30010122'">|单个音频时长不要超过5秒</text> -->
							<text v-if="ywxlxh == '30010123'">支持视频格式:MP4,AVI</text>
							<text v-if="ywxlxh == '30010120'">支持文档格式:DOC,DOCX,WPS,TXT</text>
						</view>
						<view class='upload-item-text-two'>
							<text class='importFont'>提示:数量越多效果越好</text>
						</view>
					</view>
					<view class='model-table-button'>
						<view class='upload-bottom-text'>
							已上传:{{item.datalist}}
						</view>
						<view class='model-button-query' @click='queryImgList(item)'>查看</view>
						<view class='model-button-query' @click='importFile(item)'>导入</view>
						<view class='model-button-delete' @click='changeDataNmae(item)'>修改</view>
						<view class='model-button-delete' @click='deletList(item)'>删除</view>
					</view>
				</view>
				<view class='upload-item' v-if="LabelList&&LabelList.length&&LabelList.length>0">
					<view v-if="showUploadFile!='success'" class='showupload'>请等待模型训练完成!</view>
					<view class='upload-item-title'>分类名称:未标记数据</view>
					<view class='upload-item-button'>
						<view class='upload-item-icon'>
							<image src="../../../static/upload.svg" mode="scaleToFill"
								style="width: 60rpx;height: 60rpx;">
							</image>
						</view>
						<view class='upload-item-text'>点击查看未分类数据
							<text v-if="ywxlxh == '30010121'">图片|</text>
							<text v-if="ywxlxh == '30010122'">音频</text>
							<text v-if="ywxlxh == '30010123'">视频|</text>
							<text v-if="ywxlxh == '30010120'">文档|</text>

							<text v-if="ywxlxh == '30010121'">支持图片格式:JPG,PNG</text>
							<!-- <text v-if="ywxlxh == '30010122'">|单个音频时长不要超过5秒</text> -->
							<text v-if="ywxlxh == '30010123'">支持视频格式:MP4,AVI</text>
							<text v-if="ywxlxh == '30010120'">支持文档格式:DOC,DOCX,WPS,TXT</text>
						</view>
						<view class='upload-item-text-two'>
							<!-- <text class='importFont'>提示:数量越多效果越好</text> -->
						</view>
					</view>
					<view class='model-table-button'>
						<view class='upload-bottom-text'>
							已上传:{{LabelList.length}}
						</view>
						<view class='model-button-query' @click='querylabeLIST'>标记</view> 
						<view class='model-button-query' @click='querylabeLIST'>查看</view>
					</view>
				</view>
			</view>
			<view class='add-but' @click="addDataList">添加更多分类
				<image src="../../../static/add.svg" mode="scaleToFill" style="width: 32rpx;height: 32rpx;">
				</image>
			</view>
		<!-- 	<view class='add-but' @click="addImport">导入数据
				<image src="../../../static/add.svg" mode="scaleToFill" style="width: 32rpx;height: 32rpx;">
				</image>
			</view> -->
			<view class='add-but' @click="gosxt">绑定摄像头
				<image src="../../../static/add.svg" mode="scaleToFill" style="width: 32rpx;height: 32rpx;">
				</image>
			</view>
			
		</scroll-view>
		<uni-popup ref="dialogInput" type="dialog">
			<uni-popup-dialog ref="inputClose" mode="input" title="数据分类名称" :value="dataname" placeholder="请输入数据分类名称"
				@close="close" @confirm="dialogInputConfirm"></uni-popup-dialog>
		</uni-popup>


		<uni-popup ref="ModelInput" type="dialog">
			<uni-popup-dialog ref="inputClose2" mode="input" title="数据分类名称" :value="dataname" placeholder="请输入数据分类名称"
				@confirm="ModelConfirm"></uni-popup-dialog>
		</uni-popup>
		
		<uni-popup ref="importFile" type="dialog">
			<uni-popup-dialog ref="inputClose3" mode="input" title="导入文件网站地址" :value="dataname" placeholder="请输入导入文件网站地址"
				@confirm="ImportConfirm"></uni-popup-dialog>
		</uni-popup>

		<view class='video-bottom-button'>
			<button @click='start'>开始训练</button>
		</view>
	</view>
</template>

<script>
	import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
	import newUploadList from '../../../common/newUploadList.js';
	export default {
		components: {
			uniPopupDialog
		},
		data() {
			return {
				dataSet: [],
				dataname: '',
                ImportFile:{},
				type: '图片'
			};
		},
		props: {
			ywbh: {
				type: String || Number || Object,
				default: () => {
					return null
				}
			},
			ywxlxh: {
				type: String || Number || Object,
				default: () => {
					return null
				}
			},
			datalist: {
				type: Array,
				default: () => {
					return []
				}
			},
			showUploadFile: {
				type: String,
				default: () => {
					return 'success'
				}
			},
			LabelList: {
				type: Array,
				default: () => {
					return []
				}
			},
		},

		methods: {
			//导入文件打开
			importFile(item){
				this.ImportFile.ywbh = item.ywbh
				this.ImportFile.classification = item.zgxh
				this.$refs['ModelInput'].val = ''
				this.$refs['importFile'].open()
			},
			querylabeLIST(){
				uni.navigateTo({
					url: `/pages/subPackages/myModel/model-label?ywbh=${this.ywbh}&ywxlxh=${this.ywxlxh}`,
				})
			},
			addDataList() {
				this.$refs['inputClose'].val = ''
				this.$refs['dialogInput'].open()

			},
			changeDataNmae() {
				this.$refs['inputClose'].val = ''
				this.$refs['ModelInput'].open()

			},
			close() {
				this.$refs['dialogInput'].close()
			},
			//导入文件
			ImportConfirm(val) {
				if (val == '' || val == null || val == undefined) {
					return false
				}
				this.ImportFile.dataUrl =  val
				this.$http.post('/dataSets/autoGetDatasets', {
					...this.ImportFile
				}).then(wj => {
					this.$refs['importFile'].close()
					this.$emit('queryData')

				})
			
				
				
			},
			//修改分类名称
			ModelConfirm(val) {
				if (val == '' || val == null || val == undefined) {
					return false
				}
				let nameStr = val.trim()
				let namelist = []
				this.datalist.forEach(item => {
					namelist.push(item.zgmc)
				})
				if (namelist.indexOf(nameStr) != -1) {
					this.$com.showModal('分类名称不能相同!')
					return false
				}
				// 关闭窗口后，恢复默认内容
				this.$http.post('/model/category/add', {
					ywbh: this.ywbh,
					zgmc: nameStr
				}).then(wj => {
					this.$refs['dialogInput'].close()
					this.$emit('queryData')

				})
			},
			//添加分类
			dialogInputConfirm(val) {
				if (val == '' || val == null || val == undefined) {
					return false
				}
				let nameStr = val.trim()
				let namelist = []
				this.datalist.forEach(item => {
					namelist.push(item.zgmc)
				})
				if (namelist.indexOf(nameStr) != -1) {
					this.$com.showModal('分类名称不能相同!')
					return false
				}
				// 关闭窗口后，恢复默认内容
				this.$http.post('/model/category/add', {
					ywbh: this.ywbh,
					zgmc: nameStr
				}).then(wj => {
					this.$refs['dialogInput'].close()
					this.$emit('queryData')

				})
			},

			deletList(item) {
				uni.showModal({
					title: `确认删除${item.zgmc}`,
					content: `是否删除该分类,以及该分类下的所有数据!`,
					confirmText: '确定',
					success: (res) => {
						if (res.confirm) {
							this.$http.post('/model/category/del', {
								zgxh: item.zgxh
							}).then(wj => {
								this.$emit('queryData')

							})
							this.$emit('queryData')
						}

					}
				});

			},
			queryImgList(item) {
				uni.navigateTo({
					url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}&ywxlxh=${this.ywxlxh}`,
				})
			},
			async changeImg(item) {
				if (this.ywxlxh == '30010122') {
					newUploadList.changeFile('sound',
						`zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}&ywxlxh=${this.ywxlxh}&type=index`)
					return false
				}
				this.$com.showLoading()
				newUploadList.changeFile('img', '', 27).then(async res => {
					let Base64List = res
					await this.$api.uploadFile4ModelList({
						classification: item.zgxh + '',
						ywbh: this.ywbh,
						files: Base64List
					})
					this.$emit('queryData')
					this.$com.hideLoading()
				}).catch(e => {
					this.$com.hideLoading()
				})



			},
			start() {
				//let validate = true
				if (this.datalist.length < 2) {
					//validate = false
					this.$com.showModal('训练模型至少需要您创建两个数据分类!')
					return false
				}
				// this.datalist.forEach(item=>{
				// 	if(item.datalist<1){
				// 		validate = false
				// 	}
				// })
				// if(!validate){
				// 	this.$com.showModal('每个数据分类下至少需要二十个数据!')
				// 	return false
				// }
				if (this.showUploadFile != "success") {
					this.$com.showModal('您有正在进行中的训练任务，请先等待训练结束')
					return false
				}

				uni.showModal({
					title: `训练确认`,
					content: `训练需要一些时间，确认开始训练吗？`,
					confirmText: '确定',
					success: (res) => {
						if (res.confirm) {
							this.$emit('test')
						}

					}
				});
			},
			lower() {

			},
			gosxt() {
				uni.navigateTo({
					url: this.$util.objectToUrl('/pages/subPackages/webCam/list', {
						isBind: true,
						zgmc: '',
						appid: '',
						ywbh: this.ywbh
					})
				})

			}
		}
	};
</script>

<style lang="scss" scoped>
	.com-view {
		margin-bottom: 130rpx;
		height: 100vh;
		box-sizing: border-box;
		overflow: hidden;
	}

	.upload {
		display: flex;
		flex-direction: column;
		align-items: center;

		.upload-item {
			width: 700rpx;
			height: 330rpx;
			box-shadow: rgba(0, 0, 0, 0.2) 0px 2px 1px -1px, rgba(0, 0, 0, 0.14) 0px 1px 1px 0px, rgba(0, 0, 0, 0.12) 0px 1px 3px 0px;
			background: #ffffff;
			margin-bottom: 20rpx;
			position: relative;

			.showupload {
				width: 700rpx;
				height: 330rpx;
				z-index: 20;
				background-color: rgba(0, 0, 0, 0.8);
				position: absolute;
				top: 0rpx;
				left: 0rpx;
				line-height: 330rpx;
				text-align: center;
				color: #ffffff;
			}

			.upload-item-title {
				height: 70rpx;
				font-size: 32rpx;
				color: #000000;
				line-height: 70rpx;
				padding-left: 20rpx;
				font-size: 32rpx;

			}

			.upload-item-button {
				height: 200rpx;
				background: #f5f6fa;
				padding-top: 40rpx;
				box-sizing: border-box;
				display: flex;
				flex-direction: column;
				align-items: center;

				.upload-item-icon {
					height: 70rpx;
					width: 60rpx;
				}

				.upload-item-text {
					font-size: 28rpx;
					color: #959596;
					margin-bottom: 14rpx;
				}

				.upload-item-text-two {
					font-size: 24rpx;
					color: #6a6b6e;
				}
			}

		}

	}

	.model-table-button {
		height: 60rpx;
		padding-right: 20rpx;
		padding-left: 20rpx;
		box-sizing: border-box;

		.upload-bottom-text {
			float: left;
			height: 60rpx;
			line-height: 60rpx;
			color: #000000;
			font-size: 28rpx;
		}

		.model-button-query {
			width: 60rpx;
			text-align: center;
			height: 70rpx;
			line-height: 70rpx;
			color: #33aef3;
			font-size: 28rpx;
			float: right;
		}

		.model-button-delete {
			width: 60rpx;
			text-align: center;
			height: 70rpx;
			line-height: 70rpx;

			font-size: 28rpx;
			float: right;
			color: #f56c6c;
			margin-right: 10rpx;

		}
	}

	.add-but {
		font-size: 32rpx;
		margin-top: 20rpx;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #3b86fd;
	}

	.video-bottom-button {
		position: fixed;
		bottom: 50rpx;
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

	.scroll-Y {
		height: 80vh;
		padding-bottom: 30rpx;
		box-sizing: border-box;
	}

	.importFont {
		color: #880E4F;
	}
</style>