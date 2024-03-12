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
						<view class="r">{{item.cjsj?item.cjsj:''}}</view>
					</view>
					<template v-if="item.sfqy===0||item.sfqy===1">
						<view class="l"></view>
						<view class="r" style="display: flex;justify-content: flex-end;align-items: center;margin-top: 10px;">
							<view style="color: #4baffe;" @click="refreshFn">刷新</view>
						</view>
					</template>
					<template v-if="item.sfqy===2">
						<view class="training-item">
							<view class="l">结束时间:</view>
							<view class="r">{{item.jssj?item.jssj:''}}</view>
						</view>
						<view class="training-item">
							<view class="l">模型ID:</view>
							<view class="r">{{item.zgnr}}</view>
						</view>
						<view class="training-result-item">
							<view class="training-item">
								<view></view>
								<view class="c"><text class="sx"></text><text>训练结果</text><text class="sx"></text></view>
								<view></view>
							</view>
							<view class="training-item">
								<view class="l"></view>
								<view class="c">{{item.shm}}</view>
								<view class="r"></view>
							</view>
						</view>
						<view class="training-item">
							<view class="l"></view>
							<view class="r">
								<text class="zzxl" style="margin: 0 5px;" @click="predictionFn(item)">测试</text>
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
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="popup-content-title">
					<view style="flex: 1; white-space: nowrap;display: flex;justify-content: center;align-items: center;">模型ID:{{predictionData.modelId}}</view>
				</view>
				<view class="popup-content-content">
					<view class="popup-content-image">
						<image class="img" :src="predictionData.inputData" @click="previewImage(predictionData.inputData)"></image>
					</view>
					<view class="popup-content-result">
						<view class="popup-content-result-t">预测结果</view>
						<view class="popup-content-result-b">{{predictionData.max_label}}</view>
					</view>
				</view>
				<view class="popup-content-btns">
					<button class="fww-btn-error model-input-btn" style="flex: 1;" type="error" @click="closePopupFn">关闭</button>
					<button class="fww-btn-primary model-input-btn" style="flex: 2;" type="primary"  @click="predictionFn(predictionData)">重新预测</button>
				</view>
			</view>		
		</uni-popup>
	</view>
</template>

<script>
import  newUploadList  from '../../../common/newUploadList.js';
export default {
	data() {
		return {
			trainingList: [],
			canLoadMore:true,
			pageData:{
				pageNum:1,
				pageSize:10,
				pageTotal:0,
			}
		};
	},
	props:{
		ywbh:{
			type:String||Number,
			default:''
		},
		ywxlxh:{
			type:String||Number,
			default:''
		},
	},
	async created() {
		this.pageData.pageNum = 1;
		await this.getTrainingList();
	},
	methods: {
		//刷新
		async refreshFn(){
			this.pageData.pageNum = 1;
			await this.getTrainingList();
		},
		async getTrainingList(){
			await this.$com.showLoading();
			this.$emit('canTraining',false)
			await this.$http.post('/model/application/queryTrainList',{ywbh:this.ywbh,...this.pageData},{noLoad:true}).then(async res=>{
				if(this.pageData.pageNum === 1){
					this.trainingList = [];
					setTimeout(()=>{
						this.trainingList = res;
						if(this.trainingList.length===0){
							this.$emit('canTraining',true);
						}else if(this.trainingList.length>0&&(this.trainingList[0].sfqy===2||this.trainingList[0].sfqy===-1)){
							this.$emit('canTraining',true);
						}	
					},0)
				}else{
					this.trainingList = [...this.trainingList,...res];
					if(this.trainingList.length===0){
						this.$emit('canTraining',true);
					}else if(this.trainingList.length>0&&(this.trainingList[0].sfqy===2||this.trainingList[0].sfqy===-1)){
						this.$emit('canTraining',true);
					}	
				}
				if(res.length==0){
					this.canLoadMore = false;
				}else{
					this.canLoadMore = true;
				}
				await this.$com.hideLoading();
				
			}).catch(async err=>{
				await this.$com.hideLoading();
			})
		},
		//预测
		async predictionFn(item){
			let imgBase64 = await newUploadList.changeFile('img');
			console.log(imgBase64)
			await this.$com.showLoading();
			let accountInfo = uni.getAccountInfoSync();
			let url = '';
			if(accountInfo.miniProgram.envVersion=='release'){
				//小程序正式版
				url = 'https://www.fangwinwin.com.cn:30999/aii/uploadFile4exeModelV2';
			}else{
				url = 'https://www.fangwinwin.com.cn:30999/aii/uploadFile4exeModelV2';
			}
			let postData = {
				_token: this.$store.getters['moduleLogin/getToken'],
				ywbh: this.ywbh,
				ywdyxh: this.ywxlxh,
				existModelId: item.zgnr,
				file_base64: imgBase64[0].filecontent,
				file_extension: imgBase64[0].filetype
			}
			await this.$http.post(url,postData,{noLoad:false}).then(async r=>{
				
			})
			// await this.$http.post('/model/application/prediction',{ywbh:this.ywbh,modelId:item.zgnr,filePath:filePath},{noLoad:false}).then(async r=>{
			// 	this.predictionData = r;
			// 	this.predictionData.zgnr = item.zgnr;
			// 	this.predictionData.modelId = item.zgnr;
			// 	await this.$com.hideLoading();
			// 	this.$refs.popup.open('center');
			// }).catch(async err=>{
			// 	await this.$com.hideLoading();
			// })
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
.com-view{
	padding:0 10px;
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
.model-input-btn{
	height: 40px;
	font-size: 16px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	min-width: 85px;
	margin: 0 5px;
}
</style>
