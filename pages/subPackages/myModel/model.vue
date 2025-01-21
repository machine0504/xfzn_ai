<template>
	<view class='model-page'>
		<view class='model-list-title'>创建我的应用</view>
		<view class='model-class'>
			<view class='model-class-item'>
				<view class='model-class-item-icon'>
					<image src="../../../static/img.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;">
					</image>
				</view>
				<view class='model-class-item-text'>
					<view class='text-title'>图片分类
						<image @click="showinfo('img')" src="../../../static/wenhao.svg" mode="scaleToFill"
							style="width: 32rpx;height: 32rpx;"></image>
					</view>
					<view class='text-describe'>自动识别不同图片的含义</view>
				</view>
				<view class='model-class-item-button'>
					<view class='create-button' @click="goCreate('图片应用')">去创建</view>
				</view>
			</view>
			<view class='model-class-border1'></view>
			<view class='model-class-border2'></view>
			<view class='model-class-item'>
				<view class='model-class-item-icon'>
					<image src="../../../static/sound.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;">
					</image>
				</view>
				<view class='model-class-item-text'>
					<view class='text-title'>声音分类
						<image @click="showinfo('sound')" src="../../../static/wenhao.svg" mode="scaleToFill"
							style="width: 32rpx;height: 32rpx;"></image>
					</view>
					<view class='text-describe'>自动识别小孩、宠物等声音的含义</view>
				</view>
				<view class='model-class-item-button'>
					<view class='create-button' @click="goCreate('声音应用')">去创建</view>
				</view>
			</view>
			<view class='model-class-border1'></view>
			<view class='model-class-border2'></view>
<!-- 			<view class='model-class-item'>
				<view class='model-class-item-icon'>
					<image src="../../../static/video.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;">
					</image>
				</view>
				<view class='model-class-item-text'>
					<view class='text-title'>视频分类
						<image @click="showinfo('video')" src="../../../static/wenhao.svg" mode="scaleToFill"
							style="width: 32rpx;height: 32rpx;"></image>
					</view>
					<view class='text-describe'>自动识别不同行为的含义</view>
				</view>
				<view class='model-class-item-button'>
					<view class='create-button' @click="goCreate('视频应用')">去创建</view>
				</view>
			</view>
			<view class='model-class-border1'></view>
			<view class='model-class-border2'></view>
			<view class='model-class-item'>
				<view class='model-class-item-icon'>
					<image src="../../../static/text.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;">
					</image>
				</view>
				<view class='model-class-item-text'>
					<view class='text-title'>智能问答
						<image @click="showinfo('text')" src="../../../static/wenhao.svg" mode="scaleToFill"
							style="width: 32rpx;height: 32rpx;"></image>
					</view>
					<view class='text-describe'>上传文档、基于文档实现问与答</view>
				</view>
				<view class='model-class-item-button'>
					<view class='create-button' @click="goCreate('问答应用')">去创建</view>
				</view>
			</view> -->
		</view>
		<view class='split_box'></view>
		<view class='model-list-title'>我的已有应用</view>
		<view class='model-list-type'>
			<view @click="changeActive('全部应用')" :class="{'active-button':active=='全部应用'}"
				class='model-list-button margin-class-button'>
				全部应用
			</view>
			<view @click="changeActive('图片应用')" :class="{'active-button':active=='图片应用'}"
				class='model-list-button margin-class-button'>
				图片分类
			</view>
			<view @click="changeActive('声音应用')" :class="{'active-button':active=='声音应用'}"
				class='model-list-button margin-class-button'>
				声音分类
			</view>
<!-- 			<view @click="changeActive('视频应用')" :class="{'active-button':active=='视频应用'}"
				class='model-list-button margin-class-button'>
				视频分类
			</view>
			<view @click="changeActive('文本应用')" :class="{'active-button':active=='文本应用'}"
				class='model-list-button margin-class-button'>
				智能问答
			</view> -->

		</view>
		<view v-if='modellist.length&&modellist.length>0' class='model-list-table'>
			<view v-for='(item,index) in modellist' :key="item.zgmc" class='model-table-item'>
				<view class='model-table-tr'>
					<view class='model-table-tr-icon'></view>
					{{item.zgmc}}
					<view class='changebutton' @click='changeName(item)'>(修改名称)</view>
				</view>
				<view class='model-table-td'>
					<!-- 调试次数:1|上传数据量:200|通过率:80% -->
					创建时间:{{item.cjsj}}
				</view>
				<view class='model-table-border'></view>
				<view class='model-table-button'>
					<view class='model-button-query' @click='goDetail(item)'>查看</view>
					<view class='model-button-delete' v-if='item.isfb== 0' @click='deleteYy(item)'>删除</view>
				</view>
			</view>
		</view>
		<view v-else class='model-list-info'>
			<view class='model-info-item'><uni-icons type="gift" size="40" color="#333333" /></view>
			<view class='model-info-item'>暂无相关应用</view>
		</view>
		<uni-popup ref="dialogInput" type="dialog">
			<uni-popup-dialog ref="inputClose" mode="input" title="应用名称" :value="modelName" placeholder="请输入应用名称"
				@confirm="dialogInputConfirm"></uni-popup-dialog>
		</uni-popup>


	</view>
</template>

<script>
	import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
	export default {
		data() {
			return {
				active: '全部应用',
				modellist: [],
				ywxlxh: '',
				modelName: '',
				ywbh: null,
				grInfo:{}
			};
		},
		components: {
			uniPopupDialog
		},
		onShow(option) {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			// if(this.grInfo.dwinfo.dwlb!='有房家庭'){
				this.queryModel()
			// }else{
			// 	uni.showModal({
			// 		title:'温馨提示',
			// 		content:'个人暂未开通此功能,请注册单位后在进下应用训练/创作',
			// 		cancelText:'暂不',
			// 		confirmText:'立即前往',
			// 		success: (res) => {
			// 			if(res.confirm){
			// 				uni.navigateTo({
			// 					url:'/pages/subPackages/unitregister/unitregister'
			// 				})
			// 			}else{
			// 				uni.navigateBack()
			// 			}
			// 		}
			// 	})
			// }
		},
		methods: {

			changeName(item) {
				this.modelName = item.zgmc
				this.ywbh = item.ywbh
				this.$refs['dialogInput'].open()
			},

			queryModel() {
				this.$http.post('/model/application/queryModelApp', {
					pageNum: 1,
					pageSize: 20,
					ywxlxh: this.ywxlxh
				}).then(res => {
					this.modellist = res
				})
			},
			goDetail(item) {
				let ywxlxh = ''
				if (item.sjywmc == '图片分类') {
					ywxlxh = '30010121'
				}
				if (item.sjywmc == '文本分类') {
					ywxlxh = '30010120'
				}
				if (item.sjywmc == '声音分类') {
					ywxlxh = '30010122'
				}
				if (item.sjywmc == '视频分类') {
					ywxlxh = '30010123'
				}
				uni.navigateTo({
					url: `/pages/subPackages/myModel/modelIndex?ywxlxh=${ywxlxh}&ywbh=${item.ywbh}&zgmc=${item.zgmc}`,
				})
			},
			changeActive(text) {
				this.ywxlxh= ''
				this.active = text
				if (text == '图片应用') {
					this.ywxlxh = '30010121'
				}
				if (text == '文本应用') {
					this.ywxlxh = '30010120'
				}
				if (text == '声音应用') {
					this.ywxlxh = '30010122'
				}
				if (text == '视频应用') {
					this.ywxlxh = '30010123'
				}
				this.queryModel()
			},
			goCreate(text) {
				if(text!='图片应用'&&text != '声音应用'){
					this.$com.showToast('目前仅开放图片和声音小模型,更多内容敬请期待!')
					return false
				}
				// if(text!='图片应用'){
				// 	this.$com.showToast('目前仅开放图片小模型,更多内容尽请期待!')
				// 	return false
				// }
				if (text == '图片应用') {
					this.ywxlxh = '30010121'
				}
				if (text == '文本应用') {
					this.ywxlxh = '30010120'
				}
				if (text == '声音应用') {
					this.ywxlxh = '30010122'
				}
				if (text == '视频应用') {
					this.ywxlxh = '30010123'
				}
				uni.navigateTo({
					url: `/pages/subPackages/myModel/createModel?ywxlxh=${this.ywxlxh}`,
				})
			},
			showinfo(type) {
				let str = ''
				if (type == 'img') {
					str = '平台会根据您提供的图片和分类对模型进行训练，训练完成后，可以自动识别您提供的新图片；您还可以把您制作的应用发布出来给其他用户付费使用，获取一定的收入'
				}
				if (type == 'sound') {
					str = '平台会根据您提供的音频文件和分类对模型进行训练，训练完成后，可以自动识别您提供的新音频文件；您还可以把您制作的应用发布出来给其他用户付费使用，获取一定的收入'
				}
				if (type == 'video') {
					str = '平台会根据您提供的视频文件和分类对模型进行训练，训练完成后，可以自动识别您提供的新视频文件；您还可以把您制作的应用发布出来给其他用户付费使用，获取一定的收入'
				}
				if (type == 'text') {
					str = '平台会自动学习您提供的文档，例如产品说明书等，然后您可以通过提问的方式获取文档内容；您还可以把您制作的应用发布出来给其他用户付费使用，获取一定的收入'
				}
				uni.showModal({
					title: '说明',
					content: `${str}`,
					showCancel: false,
					confirmText: '我知道啦',
					success: () => {}
				});
			},
			dialogInputConfirm(val) {
				if (val == '' || val == null || val == undefined) {
					return false
				}
				this.modelName = val
				this.$http.post('/model/application/upAppName', {
					ywbh: this.ywbh,
					zgmc: val,
					zgnr: '暂无'
				}).then(res => {
					this.queryModel()
				})


			},
			deleteYy(item){
				uni.showModal({
					title: `确认删除${item.zgmc}`,
					content: `是否删除该应用,以及该应用下的所有数据!`,
					confirmText: '确定',
					success: (res) => {
						if(res.confirm){
							this.$http.post('/model/application/delModelApp',{ywbh:item.ywbh}).then(wj=>{
								this.queryModel()
							})
							
						}
					
					}
				});
			},

		}
	};
</script>

<style lang="scss" scoped>
	.model-page {

		background: #ffffff;
		min-height: 100vh;
		padding-bottom: 50rpx;
	}

	.model-class {
		padding-top: 30rpx;

		padding-left: 38rpx;
		padding-right: 38rpx;

		.model-class-item {
			height: 90rpx;
			width: 100%;
			display: flex;
			margin-top: 30rpx;

			.model-class-item-icon {
				height: 90rpx;
				width: 90rpx;
				border-radius: 50%;
				background: #e8f1ff;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.model-class-item-text {
				width: 450rpx;
				height: 90rpx;
				box-sizing: border-box;
				padding-top: 12rpx;
				padding-bottom: 12rpx;
				padding-left: 34rpx;

				.text-title {
					color: #060a17;
					font-size: 32rpx;
					font-weight: 500;
					display: flex;
					align-items: center;

					image {
						margin-left: 10rpx;
					}

				}

				.text-describe {
					color: #7a818d;
					font-size: 28rpx;
				}

			}

			.model-class-item-button {
				width: 140rpx;
				height: 90rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.create-button {
					height: 60rpx;
					width: 138rpx;
					background: #1e80ff;
					color: #ffffff;
					font-size: 28rpx;
					text-align: center;
					line-height: 58rpx;
					border-radius: 40rpx;
				}
			}
		}

		.model-class-border1 {
			height: 1rpx;
			background: #f0f1f3;
			width: 100%;
			margin-top: 30rpx;
		}

		.model-class-border2 {
			height: 1rpx;
			background: #f9f9fa;
			width: 100%;
			margin-bottom: 30rpx;
		}

	}

	.margin-class {
		margin-top: 30rpx;
	}

	.margin-class-button {
		margin-right: 15rpx;
	}

	.model-list-title {
		font-size: 32rpx;
		color: #1d212d;
		display: flex;
		justify-content: flex-start;
		padding-left: 38rpx;
		padding-right: 38rpx;
		padding-top: 20rpx;
		font-weight: 500;


	}

	.model-list-type {
		height: 30rpx;
		display: flex;
		margin-top: 20rpx;
		padding-left: 38rpx;
		padding-right: 38rpx;
	}

	.model-list-button {
		width: 162rpx;
		height: 60rpx;
		background: #f2f2f2;
		border-radius: 25rpx;
		text-align: center;
		line-height: 60rpx;
		font-size: 28rpx;
		color: #2c2c2c;
		letter-spacing: 2rpx;
	}

	.active-button {
		color: #ffffff;
		background: #333333;
	}

	.model-list-info {
		width: 100%;
		margin-top: 60rpx;
		background: #f5f6fa;
		height: 200rpx;
		border-radius: 20rpx;
		padding-top: 30rpx;
		box-sizing: border-box;
		padding-left: 38rpx;
		padding-right: 38rpx;

	}

	.model-info-item {

		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		width: 100%;
		opacity: 0.5;
	}

	.model-list-table {
		margin-top: 60rpx;
		padding-left: 38rpx;
		padding-right: 38rpx;

		.model-table-item {
			width: 100%;
			height: 200rpx;
			box-shadow: 0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(0, 0, 0, 0.14), 0px 1px 3px 0px rgba(0, 0, 0, 0.12);
			box-sizing: border-box;
			padding: 30rpx;
			position: relative;

			.model-table-tr {
				height: 40rpx;
				display: flex;
				font-size: 28rpx;
				color: #575757;

				.model-table-tr-icon {
					width: 8rpx;
					height: 32rpx;
					background: #568dea;
					margin-right: 10rpx;
				}
			}

			.model-table-td {
				font-size: 24rpx;
				color: #000000;
				font-weight: bold;
				margin-top: 20rpx;
			}

			.model-table-border {
				width: 100%;
				height: 1rpx;
				background: #efefef;
				margin-top: 20rpx;
				position: absolute;
				bottom: 60rpx;
				left: 0rpx;
			}

			.model-table-button {
				height: 60rpx;

				margin-top: 40rpx;

				.model-button-query {
					width: 60rpx;
					text-align: center;
					height: 100%;
					line-height: 100%;
					color: #33aef3;
					font-size: 24rpx;
					float: right;
				}

				.model-button-delete {
					width: 60rpx;
					text-align: center;
					height: 100%;
					line-height: 100%;
					color: #f56c6c;
					font-size: 24rpx;
					float: right;
				}
			}
		}
	}

	.changebutton {
		width: 140rpx;
		text-align: center;
		height: 100%;
		line-height: 100%;
		color: #33aef3;
		font-size: 24rpx;
		float: right;
		margin-left: 5rpx;
	}

	.split_box {
		height: 18rpx;
		background: #f2f3f5;
		margin-top: 30rpx;
	}
</style>
