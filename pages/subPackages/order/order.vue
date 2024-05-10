<template>
	<view class="container">
		<!-- 		<view class="order-wrap" v-for="(item,index) in orderData" :key="index">
			<view class="order-item">
			  <image class="product-image" src="../../../static/hycz.png" mode="scaleToFill"></image>
			  <view class="product-info">
				  <view class="product-left">
				  	<text class="product-name">{{item.zgmc}}</text>
				  	<text class="product-quantity">数量：1</text>
				  	<text class="product-time">{{item.jyfqsj}}</text>
				  </view>
				  <view class="product-right">
				  	<text class="order-status">已付</text>
				  	<text class="order-money">￥{{item.zgdj}}</text>
					<text></text>
				  </view>
			  </view>
			</view>
			<view class="order-summary">
				<view class="">
					<text class="order-ywbh">订单号：{{item.ywbh}}</text>
				</view>
			  <view class="order-kp" v-if="item.invoicestatus=='1'" @click="seeFp(item.dh)">
			  	查看发票
			  </view>
			  <view class="order-mkp" v-else>
			  	暂未开票
			  </view>
			</view>
		</view> -->
		<view class="dSLComVueTop" :class="{ 'goods-tab-fixed': isFixedGoodsTab }">
			<view class="dSLComVueTopLeft">
				<image src="../../../static/search.png" class="dSLComVueTopLeftImg"
					style="width: 30rpx;height: 30rpx;flex: none;"></image>
				<input class="dSLComVueTopLeftInput" confirm-type="search" @confirm="onClickInput"
					v-model="search_input" type="text" placeholder="请输入搜索内容" />
				<view class="dSLComVueTopLeftDel" v-if="search_input" @click="onClickDel">
					<image src="../../../static/del.png" class="dSLComVueTopLeftDelImg"
						style="width: 35rpx;height: 35rpx;flex: none;"></image>
				</view>
			</view>
			<view class="dSLComVueTopRight">
				<view class="dSLComVueTopRightBtn" @click="onClickInput"
					:style="'border: 1px solid '+color_border+';color: '+color_text+';'">
					{{search_name?search_name:'搜索'}}
				</view>
			</view>
		</view>
		<view class="ai-model" v-if="orderData.length>0">
			<view class='model-class' v-for="(item,index) in orderData" :key="index">
				<view class='model-class-item'>
					<view class=""
						style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
						<view class='model-class-item-icon'>
							<image src="../../../static/text.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;"
								v-if="item.ywxlxh=='30010120'">
							</image>
							<image src="../../../static/img.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;"
								v-if="item.ywxlxh=='30010121'">
							</image>
							<image src="../../../static/sound.svg" mode="scaleToFill"
								style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010122'">
							</image>
							<image src="../../../static/video.svg" mode="scaleToFill"
								style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010123'">
							</image>
						</view>
					</view>
					<view class='model-class-item-text'>
						<view class='text-title'>{{item.zgmc}}
							<!-- 								<image @click="showinfo(item.zgnr)" src="../../../static/wenhao.svg" mode="scaleToFill"
									style="width: 32rpx;height: 32rpx;"></image> -->
						</view>
						<view class='text-describe'>购买时间:{{item.jyfqsj}}</view>
						<!-- <view class='text-xlnum'>全国销量:<text>{{item.buynum}}</text></view> -->
					</view>
					<view class='model-class-item-button'>
						<view class="orderje">
							<text class="t1">￥</text>
							<text class="t2">{{item.zgdj}}</text>
						</view>
					</view>
				</view>
				<view class="order-button">
					<view class='create-button1' @click="goDoFp(item)" v-if="!item.kpzt&&item.kpzt!=0">开具发票</view>
					<view class='create-button2' @click="goSeeFp(item)" v-if="item.kpzt==1">查看发票</view>
					<view class='create-button3' v-if="item.kpzt==0">正在开票</view>
					<view class='create-button' @click="goDetail(item)">查看详情</view>
				</view>
				<view class='model-class-border1'></view>
				<view class='model-class-border2'></view>
			</view>
		</view>
		<view class="loadmore" v-if="orderData.length>9">
			<uni-load-more iconType="auto" :status="status" />
		</view>
		<view class="loadmore" v-if="orderData.length<1">
			<uni-load-more iconType="auto" status="noMore" />
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderData: [],
				pageSize: 10,
				pageNum: 1,
				status: 'more',
				ywxlxh: '',
				type: 2,
				// 是否开启固定
				isFixedGoodsTab: false,
				search_input: '',
				color_border: '',
				color_text: '#4baffe',
			}
		},
		//监听页面滚动
		onPageScroll(e){
			if (parseInt(e.scrollTop) > this.goodsTabOffSetTop) {
				this.isFixedGoodsTab = true;
			} else {
				this.isFixedGoodsTab = false;
			}
			// this.$refs.returnTop.topData(e.scrollTop);
		},
		onReachBottom() {
			if (this.orderData.length > 9) {
				this.status = 'loading'
				this.pageNum++
				this.$http.post('/model/application/queryPublishedAppResult', {
					pageNum: this.pageNum,
					pageSize: this.pageSize,
					ywxlxh: this.ywxlxh,
					type: this.type,
					zgmc: this.search_input,
				}).then(res => {
					if (res.length > 0) {
						this.status = 'more'
						this.orderData = this.orderData.concat(res)
						this.$forceUpdate();
					} else {
						this.status = 'noMore'
					}
				})
			}
		},
		async onShow() {
			// this.$http.get('/sfzj/member/orderList',{
			// 	pageSize:this.pageSize,
			// 	pageNum:this.pageNum
			// }).then(res=>{
			// 	console.log(res)
			// 	if(res){
			// 		this.orderData=res
			// 	}else{
			// 		uni.showModal({
			// 			title:'提示',
			// 			content:'暂无订单数据!',
			// 			showCancel:false,
			// 			success: (res1) => {
			// 				if(res1.confirm){
			// 					uni.navigateBack()
			// 				}
			// 			}
			// 		})
			// 	}
			// })
			await this.$http.post('/model/application/queryPublishedAppResult', {
				pageNum: this.pageNum,
				pageSize: this.pageSize,
				ywxlxh: this.ywxlxh,
				type: this.type,
				zgmc: this.search_input
			}).then(res => {
				console.log(res)
				this.orderData = res
			})
		},
		methods: {
			onClickDel() {
				this.search_input = ''
			},
			onClickInput() {
				if (this.search_input) {
					this.$http.post('/model/application/queryPublishedAppResult', {
						zgmc: this.search_input,
						pageSize: this.pageSize,
						pageNum: this.pageNum,
						ywxlxh: this.ywxlxh,
						type: this.type
					}).then(res => {
						this.orderData = res
						this.$forceUpdate()
					})
				} else {
					uni.showModal({
						title: '提示',
						content: '搜索内容不能为空',
						showCancel: false,
						success() {
			
						}
					})
				}
			},
			//时间转化为标准的北京时间
			timeStamp(data) {

			},
			seeFp(ywbh) {
				//跳到查看发票页面
				uni.navigateTo({
					url: `/pages/subPackages/order/seefp?ywbh=${ywbh}`
				})
			},
			async goDetail(item) {
				uni.navigateTo({
					url: `/pages/subPackages/myModel/model-detail?ywbh=${item.ywbh}&modelid=${item.modelid}`
				})
			},
			async goSeeFp(item){
				uni.navigateTo({
					url: `/pages/subPackages/order/seefp?ywbh=${item.ywbh}`
				})
			},
			async goDoFp(item){
				uni.navigateTo({
					url: `/pages/subPackages/order/fpinfo?ywbh=${item.ywbh}`
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
	.dSLComVueTop {
		width: 90%;
		height: 100rpx;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-radius: 40rpx;

		.dSLComVueTopLeft {
			flex: 1;
			height: 60rpx;
			background-color: #e8e8e8;
			border-radius: 30rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0 3%;
			// background-color: #ccc;
			border: 1rpx solid #f2f2f2;

			.dSLComVueTopLeftImg {
				flex: 1;
				height: 80rpx;
			}

			.dSLComVueTopLeftInput {
				flex: 1;
				height: 60rpx;
				padding: 0 20rpx;

			}

			.dSLComVueTopLeftDel {
				width: 70rpx;
				height: 60rpx;
				display: flex;
				align-items: center;
				justify-content: flex-end;
			}
		}

		.dSLComVueTopRight {
			width: 100rpx;
			margin-left: 30rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: flex-end;

			.dSLComVueTopRightBtn {
				width: 120rpx;
				height: 60rpx;
				border-radius: 30rpx;
				// color: red;
				display: flex;
				// color: #ff00ff;
				// border:1rpx solid #ff00ff;
				align-items: center;
				justify-content: center;
			}
		}

	}

	.container {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 10rpx 0;
		.goods-tab-fixed{
			position: fixed;
			top: 56px;
			left:12px;
			right: 12px;
			background-color: #f5f5f5;
			z-index: 999;
			padding-top: 16px;
		}
		// background-color: #eeeeee;
		// min-height: 100vh;
	}

	.header {
		display: flex;
		justify-content: center;
		padding: 8px 0;
		background-color: #2196f3;
		border-radius: 6px;
		margin-bottom: 10px;
		color: #ffffff;
	}

	.ai-model {
		width: 100%;
		height: auto;
		display: flex;
		justify-content: space-around;
		flex-wrap: wrap;

		.ai-detail {
			padding: 8px;
			width: 100%;
			height: 80px;
			background: linear-gradient(135deg, #a1c4fd, #c2e9fb);
			border-radius: 12px;
			margin-bottom: 16px;
			display: flex;
			justify-content: space-around;
			flex-wrap: wrap;

			.text-detail {
				// display: flex;
				// justify-content: center;
				// align-items: center;
				width: 80%;
			}

			.img-detail {
				width: 20%;
				display: flex;
				justify-content: center;
				align-items: flex-end;
			}
		}
	}

	.model-class {
		.model-class-item {
			height: auto;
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
				// height: 90rpx;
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
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
				}

				.text-xlnum {
					color: #7a818d;
					font-size: 28rpx;

					text {
						color: #4cd964;
						font-size: 28rpx;
						font-weight: 500;
					}
				}
			}

			.model-class-item-button {
				width: 140rpx;
				height: 90rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;

				.orderje {
					height: 60rpx;
					width: 138rpx;
					text-align: center;
					line-height: 58rpx;

					.t1 {
						color: #000000;
						font-size: 28rpx;
						font-weight: 400;
					}

					.t2 {
						color: #000000;
						font-size: 32rpx;
						font-weight: bold;
					}
				}
			}
		}
		
		.order-button{
			height: auto;
			width: 100%;
			display: flex;
			justify-content: flex-end;
			.create-button {
				height: 60rpx;
				width: 138rpx;
				background: #1e80ff;
				color: #ffffff;
				font-size: 24rpx;
				text-align: center;
				line-height: 58rpx;
				border-radius: 40rpx;
				margin-right: 16px;
			}
			
			.create-button1 {
				height: 60rpx;
				width: 138rpx;
				background: #f0ad4e;
				color: #ffffff;
				font-size: 24rpx;
				text-align: center;
				line-height: 58rpx;
				border-radius: 40rpx;
				margin-right: 16px;
			}
			.create-button2 {
				height: 60rpx;
				width: 138rpx;
				background: #4cd964;
				color: #ffffff;
				font-size: 24rpx;
				text-align: center;
				line-height: 58rpx;
				border-radius: 40rpx;
				margin-right: 16px;
			}
			.create-button3 {
				height: 60rpx;
				width: 138rpx;
				// background: #f0ad4e;
				color: #f0ad4e;
				font-size: 24rpx;
				text-align: center;
				line-height: 58rpx;
				// border-radius: 40rpx;
				margin-right: 16px;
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

	.order-wrap {
		border-radius: 6px;
		background-color: #ffffff;
		margin-bottom: 8px;

		.order-item {
			display: flex;
			padding: 16px;
			margin-bottom: 5px;

			.product-image {
				width: 100px;
				height: 100px;
				border-radius: 6px;
			}

			.product-info {
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
			}

			.product-left {
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				padding-left: 16px;

				.product-name {
					font-size: 16px;
					color: #000000;
					font-weight: bold;
				}

				.product-time,
				.product-quantity {
					font-size: 14px;
					color: #000000;
				}
			}

			.product-right {
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.order-status {
					font-size: 16px;
					color: #4cd964;
					font-weight: bold;
				}

				.order-money {
					font-size: 14px;
					color: #e64340;
				}
			}
		}

		.order-summary {
			display: flex;
			justify-content: space-around;
			align-items: center;
			padding: 8px 16px;

			.order-kp {
				font-size: 16px;
				color: #ffffff;
				padding: 4px;
				background-color: #1976d2;
				text-align: center;
				border-radius: 4px;
			}

			.order-mkp {
				font-size: 16px;
				color: #ffffff;
				padding: 4px;
				background-color: #e64340;
				text-align: center;
				border-radius: 4px;
			}
		}
	}
</style>