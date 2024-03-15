<template>
	<view class="dSLComVue">
		<view class="dSLComVueTop" :class="{ 'goods-tab-fixed': isFixedGoodsTab }">
			<view class="dSLComVueTopLeft">
				<image src="../../../static/search.png" class="dSLComVueTopLeftImg"
					style="width: 30rpx;height: 30rpx;flex: none;"></image>
				<input class="dSLComVueTopLeftInput"  confirm-type="search" @confirm="onClickInput"  v-model="search_input" type="text" placeholder="请输入搜索内容" />
				<view class="dSLComVueTopLeftDel" v-if="search_input" @click="onClickDel">
					<image src="../../../static/del.png" class="dSLComVueTopLeftDelImg"
						style="width: 35rpx;height: 35rpx;flex: none;"></image>
				</view>
			</view>
			<view class="dSLComVueTopRight">
				<view class="dSLComVueTopRightBtn" @click="onClickInput"
					:style="'border: 1px solid '+color_border+';color: '+color_text+';'">
					{{search_name?search_name:'搜索'}}</view>
			</view>
<!-- 			<view class="selectlsit">
				<view class="item" v-for="(item,index) in selectList" :key="index" @click="selectClick(item.text)">
					<view class="cont">{{item.text}}</view>
					<view :class="!popupShow?'select-single':'single'"></view>
				</view>
			</view>
			<view class="sel-content" v-if="!popupShow">
				<view class="content" v-for="(item,index) in sel_content" :key="index"
					:style="item.selected?'background-color: #1e80ff;color: #fff;':''"
					@click="sel_content_click(index,item)">
					{{item.text}}
				</view>
			</view> -->
		</view>
		<view class="">
			<view class="ai-model" v-if="aiData.length>0">
				<view class='model-class' v-for="(item,index) in aiData" :key="index">
					<view class='model-class-item'>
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
						<view class='model-class-item-text'>
							<view class='text-title'>{{item.zgmc}}
								<image @click="showinfo(item.zgnr)" src="../../../static/wenhao.svg" mode="scaleToFill"
									style="width: 32rpx;height: 32rpx;"></image>
							</view>
							<view class='text-describe'>应用描述:{{item.zgnr}}</view>
							<view class='text-xlnum'>全国销量:<text>{{item.buynum}}</text></view>
						</view>
						<view class='model-class-item-button' @click="goDetail(item)">
							<view class='isbuy' v-if="item.isbuy==1">已购买</view>
							<view class='nobuy' v-else-if="item.isbuy==0"></view>
							<view class='my' v-else-if="item.isbuy==2">我的应用</view>
							<view class='create-button'>查看详情</view>
						</view>
					</view>
					<view class='model-class-border1'></view>
					<view class='model-class-border2'></view>
				</view>
			</view>
			<view class="loadmore" v-if="aiData.length<1">
				<uni-load-more iconType="auto" status="noMore" />
			</view>
			<view class="loadmore" v-if="aiData.length>9">
				<uni-load-more iconType="auto" :status="status" />
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				search_input: '',
				color_border: '',
				color_text: '#4baffe',
				pageSize: 10,
				pageNum: 1,
				aiData: [],
				ywxlxh: '',
				status: 'more',
				// 是否开启固定
				isFixedGoodsTab: false,
				selectList:[
					{
						text:'购买状态',
						slected:true
					}
				],
				popupShow:true,
				sel_content:[
					{text:'全部',type:1,selected:true},{text:'已购',type:2,selected:false},{text:'未购',type:3,selected:false},
				]
			}
		},
		onLoad(option) {
			this.search_input = option.zgmc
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
			if (this.aiData.length > 9) {
				this.status = 'loading'
				this.pageNum++
				this.$http.post('/model/application/queryPublishedAppResult', {
					pageSize: this.pageSize,
					pageNum: this.pageNum,
					zgmc: this.search_input
				}).then(res => {
					if (res.length > 0) {
						this.status = 'more'
						this.aiData = this.aiData.concat(res)
						this.$forceUpdate();
					} else {
						this.status = 'noMore'
					}
				})
			}
		},
		async onShow() {
			await this.$onLaunched
			await this.$http.post('/model/application/queryPublishedAppResult', {
				zgmc: this.search_input,
				pageSize: this.pageSize,
				pageNum: this.pageNum
			}).then(res => {
				this.aiData = res
			})
		},
		methods: {
			async goDetail(item){
				uni.navigateTo({
					url:`/pages/subPackages/myModel/model-detail?ywbh=${item.ywbh}&modelid=${item.modelid}`
				})
			},
			async sel_content_click(index,item){
				this.pageNum=1
				await this.$http.post('/model/application/queryPublishedAppResult',{
					pageNum:this.pageNum,
					pageSize:this.pageSize,
					zgmc: this.search_input,
					type:item.type
				}).then(res=>{
					this.aiData=res
					this.sel_content.forEach((v,m)=>{
						if(m==index){
							v.selected=true
						}else{
							v.selected=false
						}
					})
					this.$forceUpdate()
				})
			},
			selectClick(text){
				this.popupShow=!this.popupShow
				this.selectList.forEach(v=>{
					if(v.text==text){
						v.selected=true
					}else{
						v.selected=false
					}
				})
				this.$forceUpdate()
			},
			onClickInput() {
				if (this.search_input) {
					this.$http.post('/model/application/queryPublishedAppResult', {
						zgmc: this.search_input,
						pageSize: this.pageSize,
						pageNum: this.pageNum
					}).then(res => {
						this.aiData = res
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
			onClickDel() {
				this.search_input = ''
			},
			showinfo(type) {
				uni.showModal({
					title: '应用描述',
					content: `${type}`,
					showCancel: false,
					confirmText: '我知道啦',
					success: () => {}
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	.dSLComVue {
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
		.ai-model {
			width: 100%;
			height: auto;
			display: flex;
			justify-content: space-around;
			flex-wrap: wrap;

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
						.text-xlnum{
							color: #7a818d;
							font-size: 28rpx;
							text{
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

						.isbuy {
							height: 60rpx;
							width: 138rpx;
							color: #4cd964;
							font-size: 24rpx;
							text-align: center;
							line-height: 58rpx;
						}
						.my{
							height: 60rpx;
							width: 138rpx;
							color:#f0ad4e;
							font-size: 24rpx;
							text-align: center;
							line-height: 58rpx;
						}
						.nobuy {
							height: 60rpx;
							width: 138rpx;
							color: #dd524d;
							font-size: 24rpx;
							text-align: center;
							line-height: 58rpx;
						}

						.create-button {
							height: 60rpx;
							width: 138rpx;
							background: #1e80ff;
							color: #ffffff;
							font-size: 24rpx;
							text-align: center;
							line-height: 58rpx;
							border-radius: 40rpx;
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
		}
		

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
	}
	.selectlsit{
		display: flex;
		justify-content: space-around;
		padding-bottom: 16px;
		.item{
			display: flex;
			align-items: center;
			flex-direction: row;
			justify-content: center;
			.cont{
				font-size: 14px;
				margin-right: 8px;
			}
			.single{
				width: 0px;
				height: 0px;
				border: 6px solid transparent;
				border-top-color: #cccccc;
				margin-top: 8px;
			}
			.select-single{
				width: 0px;
				height: 0px;
				border: 6px solid transparent;
				border-bottom-color: #4baffe !important;
				margin-top: -4px;
			}
		}
	}
</style>