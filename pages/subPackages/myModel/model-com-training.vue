<template>
	<view class="com-view">
		<template v-if="trainingList.length > 0">
			<template v-for="(item, index) in trainingList">
				<view class="view-training" :key="index">
					<view class="training-item">
						<view class="l">训练状态:</view>
						<view class="r">
							<text class="ddxl" v-if="item.sfqy===0">等待中...</text>
							<text class="zzxl" v-if="item.sfqy===1">进行中...</text>
							<text class="xlwc" v-if="item.sfqy===2">已完成</text>
							<text class="xlsb" v-if="item.sfqy===-1">训练失败</text>
						</view>
					</view>
					<view class="training-item">
						<view class="l">开始时间:</view>
						<view class="r">{{item.cjsj}}</view>
					</view>
					<view class="training-item">
						<view class="l">结束时间:</view>
						<view class="r">2024-02-27 10:23:26</view>
					</view>
					<template v-if="item.sfqy===2">
						<view class="training-result-item">
							<view class="training-item">
								<view></view>
								<view class="c"><text class="sx"></text><text>训练结果</text><text class="sx"></text></view>
								<view></view>
							</view>
							<view class="training-item">
								<view class="l">准确率:</view>
								<view class="r">
									<text class="xlwc">89%</text>
								</view>
							</view>
							<view class="training-item">
								<view class="l">错误率:</view>
								<view class="r">
									<text class="xlsb">11%</text>
								</view>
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
	</view>
</template>

<script>
export default {
	data() {
		return {
			trainingList: [],
			pageData:{
				pageNum:1,
				pageSize:10,
				pageTotal:0,
			}
		};
	},
	async created() {
		this.pageData.pageNum = 1;
		await this.getTrainingList();
	},
	methods: {
		async getTrainingList(){
			await this.$com.showLoading();
			await this.$http.post('/model/application/queryTrainList',{ywbh:'2024022700014',...this.pageData}).then(async res=>{
				this.trainingList = res;
				this.trainingList = [{cjsj:'2024-02-27 16:36:01',sfqy:2},{cjsj:'2024-02-27 16:36:01',sfqy:2},{cjsj:'2024-02-27 16:36:01',sfqy:2},{cjsj:'2024-02-27 16:36:01',sfqy:2},{cjsj:'2024-02-27 16:36:01',sfqy:2}];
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
.view-training {
	width: 100%;
	box-sizing: border-box;
	padding: 10px;
	background-color: #fff;
	border-radius: 4px;
	margin-bottom: 20px;
	position: relative;
	.training-result-item{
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
		.l{
			color: #666;
			white-space: nowrap;
		}
		.c{
			color: #555;
			display: flex;
			justify-content: center;
			align-items: center;
			white-space: nowrap;
			.sx{
				width: 6px;
				height: 16px;
				margin: 0 5px;
				background-color: $success;
			}
		}
		.r{
			.ddxl{
				color: $warning;
			}
			.zzxl{
				color: $primary;
			}
			.xlwc{
				color: $success;
			}
			.xlsb{
				color: $error;
			}
		}
	}
}
</style>
