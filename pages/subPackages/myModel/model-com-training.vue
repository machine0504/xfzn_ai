<template>
	<view class="com-view">
		<scroll-view scroll-y="true" class="scroll-Y" @scrolltolower="lowerFn">
			<template v-if="trainingList.length > 0" >
				<template v-for="(item, index) in trainingList">
					<view class="view-training" :key="index">
						<view class="training-item">
							<view class="l">训练状态:</view>
							<view class="r">
								<text class="xlsb" v-if="item.sfqy === -1">训练失败</text>
								<text class="ddxl animation-load" v-else-if="item.sfqy === 0">排队中</text>
								<text class="zzxl animation-load" v-else-if="item.sfqy === 1">训练中</text>
								<text class="xlwc" v-else-if="item.sfqy === 2">已完成</text>
								<text class="xlwc" v-else-if="item.sfqy === 3">已发布</text>
							</view>
						</view>
						<view class="training-item">
							<view class="l">开始时间:</view>
							<view class="r">{{ item.cjsj ? item.cjsj : '' }}</view>
						</view>
						<!-- 排队中和训练中 -->
						<template v-if="item.sfqy === 0 || item.sfqy === 1">
							<view class="training-item">
								<view class="l">
									<template v-if="item.sfqy === 0&&item.rank">{{`当前排在第${item.rank}位`}}</template>
								</view>
								<view class="r" style="display: flex; justify-content: flex-end; align-items: center; margin-top: 10px">
									<view class="training-item-btn" @click="refreshFn">刷新</view>
								</view>
							</view>
						</template>
						<!-- 训练失败 -->
						<template v-if="item.sfqy === -1">
							<view class="training-item">
								<view class="l">结束时间:</view>
								<view class="r">{{ item.jssj ? item.jssj : '' }}</view>
							</view>
							<view class="training-result-item" style="border: 1px solid #dd524d">
								<view class="training-item">
									<view></view>
									<view class="c">
										<text class="sx" style="background-color: #dd524d"></text>
										<text>失败原因</text>
										<text class="sx" style="background-color: #dd524d"></text>
									</view>
									<view></view>
								</view>
								<view class="training-item">
									<view class="l"></view>
									<view class="c">{{ item.shm }}</view>
									<view class="r"></view>
								</view>
							</view>
						</template>
						<!-- 训练完成和发布 -->
						<template v-if="item.sfqy === 2 || item.sfqy === 3">
							<view class="training-item">
								<view class="l">结束时间:</view>
								<view class="r">{{ item.jssj ? item.jssj : '' }}</view>
							</view>
							<view class="training-item">
								<view class="l">模型ID:</view>
								<view class="r">{{ item.modelid }}</view>
							</view>
							<view class="training-result-item">
								<view class="training-item">
									<view></view>
									<view class="c">
										<text class="sx" style="background-color: #4cd964"></text>
										<text>训练结果</text>
										<text class="sx" style="background-color: #4cd964"></text>
									</view>
									<view></view>
								</view>
								<view class="training-item">
									<view class="l"></view>
									<view class="c">{{ item.shm }}</view>
									<view class="r"></view>
								</view>
							</view>
							<view class="training-item">
								<view class="l"></view>
								<view class="r" style="display: flex; justify-content: flex-end; align-items: center; margin-top: 10px">
									<view v-if="item.sfqy != 3" class="training-item-btn" @click="delModelFn(item)" style="background-color: #dd524d;">删除</view>
									<view v-if="item.sfqy != 3" class="training-item-btn" @click="deploymentFn(item,true)">去发布</view>
									<view class="training-item-btn" @click="predictionFn(item)">点击测试</view>
									<view v-if="item.sfqy === 3" class="training-item-btn" @click="deploymentFn(item)">查看详情</view>
								</view>
							</view>
						</template>
					</view>
				</template>
			</template>
			<template v-else>
				<view class="view-empty">
					<uni-icons type="gift" size="80" color="#b7bdc6" />
					<text>暂无训练记录</text>
				</view>
			</template>
		</scroll-view>
		<prediction-model-poup ref="predictionModelPoupRef"></prediction-model-poup>
	</view>
</template>

<script>
import newUploadList from '../../../common/newUploadList.js';
export default {
	data() {
		return {
			trainingList: [],
			canLoadMore: true,
			pageData: {
				pageNum: 1,
				pageSize: 10,
				pageTotal: 0
			},
			timer:null,
		};
	},
	props: {
		ywbh: {
			type: String || Number,
			default: ''
		},
		ywxlxh: {
			type: String || Number,
			default: ''
		}
	},
	async created() {
		this.pageData.pageNum = 1;
		await this.getTrainingList();
	},
	destroyed() {
		if(this.timer){
			clearTimeout(this.timer);
		}
	},
	methods: {
		//刷新
		async refreshFn() {
			this.pageData.pageNum = 1;
			await this.getTrainingList();
		},
		//加载更多
		async lowerFn() {
			if(this.canLoadMore){
				this.pageData.pageNum ++;
				await this.getTrainingList();
			}
		},
		async getTrainingList() {
			await this.$com.showLoading();
			await this.$api.queryTrainList({ ywbh: this.ywbh, ...this.pageData }, { noLoad: true }).then(async (res) => {
				this.$emit('fileUploadType','success')
					if (this.pageData.pageNum === 1) {
						this.trainingList = [];
						setTimeout(async () => {
							this.trainingList = res;
							if(res.length>0&&(res[0].sfqy===0||res[0].sfqy===1)){
								if(this.timer){
									clearTimeout(this.timer);
								}
								this.$emit('fileUploadType','fail')
								await this.getTrainingListFirst();
							}
						}, 0);
					} else {
						this.trainingList = [...this.trainingList, ...res];
					}
					if (res.length < this.pageData.pageSize) {
						this.canLoadMore = false;
					} else {
						this.canLoadMore = true;
					}
					await this.$com.hideLoading();
				}).catch(async (err) => {
					await this.$com.hideLoading();
				});
		},
		//获取最新的一条
		async getTrainingListFirst(){
			if(this.timer){
				clearTimeout(this.timer);
			}
			console.log('开始轮询')
			this.timer = setTimeout(async()=>{
				await this.$api.queryTrainList({ ywbh: this.ywbh, ...{pageNum: 1,pageSize: 1} }, { noLoad: true,noHandle:true }).then(async res=>{
						if(res[0].sfqy===0||res[0].sfqy===1){
							this.$emit('fileUploadType','fail')
							await this.getTrainingListFirst();
						}else{
							if(this.timer){
								this.$emit('fileUploadType','success')
								clearTimeout(this.timer);
							}
						}
						this.$set(this.trainingList,0,res[0])
					}).catch(async (err) => {
						await this.getTrainingListFirst();
					});
			},10000)
		},
		//点击测试
		predictionFn(item){
			this.$refs.predictionModelPoupRef.predictionFn({
				ywbh:this.ywbh,
				ywxlxh:this.ywxlxh,
				modelid:item.modelid
			})
		},
		//发布
		async deploymentFn(item,isDeployment) {
			if(isDeployment){
				uni.navigateTo({
					url:`/pages/subPackages/myModel/model-detail?ywbh=${item.ywbh}&modelid=${item.modelid}&isDeployment=true`
				})
			}else{
				uni.navigateTo({
					url:`/pages/subPackages/myModel/model-detail?ywbh=${item.ywbh}&modelid=${item.modelid}`
				})
			}	
		},
		//删除模型
		async delModelFn(item){
			await this.$com.showModal(`确定删除此次训练成果?模型ID:${item.modelid}`,['取消','确定删除']).then(async r=>{
				if(r.btnIndex===1){
					await this.$api.delTrainModel({ywbh:item.ywbh,modelId:item.modelid}).then(async res=>{
						await this.$com.showToast('删除成功!');
						let delIndex = this.trainingList.findIndex(val=> val.modelid===item.modelid);
						if(delIndex>-1){
							this.trainingList.splice(delIndex,1);
						}
					})
				}
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.view-empty {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	border-radius: 4px;
	color: #b7bdc6;
	width: 100%;
	min-height: 200px;
}
.com-view {
	padding: 0 10px;
	height: 100vh;
}
.view-training {
	width: 100%;
	box-sizing: border-box;
	padding: 10px;
	background-color: #fff;
	border-radius: 4px;
	margin-bottom: 20px;
	position: relative;
	.training-result-item {
		padding: 5px 20px;
		border: 1px solid #2fe255;
		border-radius: 4px;
		margin-top: 5px;
	}
	.training-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		line-height: 30px;
		.l {
			color: #666;
			white-space: nowrap;
		}
		.c {
			color: #555;
			display: flex;
			justify-content: center;
			align-items: center;
			word-break: break-all;
			.sx {
				width: 6px;
				height: 16px;
				margin: 0 5px;
			}
		}
		.r {
			.ddxl {
				color: $warning;
			}
			.zzxl {
				color: $primary;
			}
			.xlwc {
				color: $success;
			}
			.xlsb {
				color: $error;
			}
		}
		.training-item-btn {
			color: #fff;
			background-color: #4baffe;
			margin-left: 8px;
			font-size: 15px;
			padding: 0 15px;
			border-radius: 4px;
			display: flex;
			justify-content: center;
			align-items: center;
			white-space: nowrap;
		}
	}
}
.popup-content-container {
	width: 92vw;
	height: 72vh;
	min-width: 300px;
	max-width: 600px;
	margin-top: -5vh;
	overflow: hidden;
	box-sizing: border-box;
	background-color: #fff;
	border-radius: 4px;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	.popup-content-title {
		width: 100%;
		box-sizing: border-box;
		line-height: 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.popup-content-content {
		width: 100%;
		height: 100%;
		overflow: hidden;
		overflow-y: scroll;
		box-sizing: border-box;
		padding: 8px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.popup-content-image {
			flex: 1;
			position: relative;
			width: 100%;
			box-sizing: border-box;
			.img {
				width: 100%;
				height: 100%;
				&::after {
					content: '点击查看原图';
					position: absolute;
					right: 0;
					bottom: 0;
					background: rgba(0, 0, 0, 0.5);
					color: #fff;
					padding: 2px 5px;
					font-size: 12px;
					border-radius: 2px;
				}
			}
		}
		.popup-content-result {
			margin-top: 20px;
			min-height: 80px;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			.popup-content-result-t {
				display: flex;
				justify-content: center;
				align-content: center;
				line-height: 40px;
				font-size: 18px;
				color: #4cd964;
				margin-bottom: 10px;
			}
			.popup-content-result-b {
				display: flex;
				justify-content: center;
				align-content: center;
				line-height: 20px;
			}
		}
	}
	.popup-content-btns {
		width: 100%;
		box-sizing: border-box;
		min-height: 50px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.model-input-btn {
	height: 40px;
	font-size: 16px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	width: 100%;
	margin: 0 5px;
}
.scroll-Y {
	height: 90vh;
	padding-bottom: 50rpx;
	box-sizing: border-box;
}
</style>
