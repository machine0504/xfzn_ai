<template>
	<view class="dSLComVue">
		<view class="dSLComVueTop">
			<view class="dSLComVueTopLeft">
				<image src="../../../static/search.png" class="dSLComVueTopLeftImg" style="width: 30rpx;height: 30rpx;flex: none;"></image>
				<input  class="dSLComVueTopLeftInput" v-model="search_input" type="text" placeholder="请输入搜索内容"/>
				<view class="dSLComVueTopLeftDel" v-if="search_input" @click="onClickDel">
					<image src="../../../static/del.png" class="dSLComVueTopLeftDelImg" style="width: 35rpx;height: 35rpx;flex: none;" ></image>
				</view>
			</view>
			<view class="dSLComVueTopRight">
				<view class="dSLComVueTopRightBtn" @click="onClickInput" :style="'border: 1rpx solid '+color_border+';color: '+color_text+';'">{{search_name?search_name:'搜索'}}</view>
			</view>
		</view>
		<view class="">
			<view class="ai-model" v-if="aiData.length>1">
				<view class='model-class' v-for="(item,index) in aiData" :key="index">
						<view class='model-class-item'>
							<view class='model-class-item-icon'> 
								<image src="../../../static/text.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010120'">
								</image>
								<image src="../../../static/img.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010121'">
								</image>
								<image src="../../../static/sound.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010122'">
								</image>
								<image src="../../../static/video.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010123'">
								</image>
							</view>
							<view class='model-class-item-text'>
								<view class='text-title'>{{item.appname}}
									<image @click="showinfo(item.appdesc)" src="../../../static/wenhao.svg" mode="scaleToFill"
										style="width: 32rpx;height: 32rpx;"></image>
								</view>
								<view class='text-describe'>应用描述:{{item.appdesc}}</view>
							</view>
							<view class='model-class-item-button'>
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
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				search_input:'',
				color_border:'',
				color_text:'#4baffe',
				pageSize:10,
				pageNum:1,
				aiData:[],
				ywxlxh:'',
				status:'more',
			}
		},
		onLoad(option) {
			this.search_input=option.zgmc
		},
		onReachBottom() {
			if(this.aiData.length>9){
				this.status='loading'
				this.pageNum++
				this.$http.post('/model/application/queryPublishedAppResult',{
					pageSize:this.pageSize,
					pageNum:this.pageNum,
					zgmc:this.search_input
				}).then(res=>{
					if(res.length>0){
						this.status='more'
						this.aiData=this.aiData.concat(res)
						this.$forceUpdate();
					}else{
						this.status='noMore'
					}
				})
			}
		},
		async onShow() {
			await this.$onLaunched
			await this.$http.post('/model/application/queryPublishedAppResult',{
				zgmc:this.search_input,
				pageSize:this.pageSize,
				pageNum:this.pageNum
			}).then(res=>{
				this.aiData=res
			})
		},
		methods:{
			onClickInput(){
				if(this.search_input){
					this.$http.post('/model/application/queryPublishedAppResult',{
						zgmc:this.search_input,
						pageSize:this.pageSize,
						pageNum:this.pageNum
					}).then(res=>{
						this.aiData=res
						this.$forceUpdate()
					})
				}else{
					uni.showModal({
						title:'提示',
						content:'搜索内容不能为空',
						showCancel:false,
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
		.ai-model{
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
								overflow:hidden;
								text-overflow:ellipsis;
								white-space:nowrap;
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
</style>