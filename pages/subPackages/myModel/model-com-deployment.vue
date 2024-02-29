<template>
	<view class="com-view">
		<template v-if="deploymentList.length > 0">
			<template v-for="(item, index) in deploymentList">
				<view class="view-training" :key="index">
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
					<view class="training-result-item">
						<view class="training-item">
							<view></view>
							<view class="c"><text class="sx"></text><text>最新评估结果</text><text class="sx"></text></view>
							<view></view>
						</view>
						<view class="training-item">
							<view class="l"></view>
							<view class="c">暂无评估</view>
							<view class="r"></view>
						</view>
					</view>
					<view class="training-item btn-item">
						<view class="l"></view>
						<view class="r">
							<button class="fww-btn-primary model-input-btn" type="primary"  @click="predictionFn(item)">预测</button>
						</view>
					</view>	
				</view>	
			</template>
		</template>
		<template v-else>
			<view class="view-empty">
				<uni-icons type="gift" size="80" color="#b7bdc6" />
				<text>暂无可用模型</text>
			</view>
		</template>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="true">
			<view class="popup-content-container">
				<view class="popup-content-title">
					<view></view>
					<view>预测模型</view>
					<view></view>
				</view>
				<view class="popup-content-content">
					<view class="popup-content-image">
						<image class="img" :src="predictionData.inputData"></image>
					</view>
					<view class="popup-content-result">
						<view class="popup-content-result-t">预测结果</view>
						<view class="popup-content-result-t">{{predictionData.max_label}}</view>
					</view>
				</view>
				<view class="popup-content-btns">
					<button class="fww-btn-primary model-input-btn" type="primary"  @click="predictionFn(item)">预测</button>
				</view>
			</view>		
		</uni-popup>
	</view>
</template>

<script>
export default {
	data() {
		return {
			deploymentList: [],
			canLoadMore:true,
			pageData:{
				pageNum:1,
				pageSize:10,
				pageTotal:0,
			},
			predictionData:{
				inputData: "https://u113409-8015-ff46004b.westx.seetacloud.com:8443/download/2024022900012_exe/401d3544-b6d1-4e0a-9944-28b7a8edc422.jpeg",
				max_label: "没盖"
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
		if(this.canLoadMore){
			this.pageData.pageNum = 1;
			await this.getDeploymentList();
		}
	},
	methods: {
		async getDeploymentList(){
			await this.$com.showLoading();
			await this.$http.post('/model/application/queryTrainList',{ywbh:this.ywbh,sfqy:2,...this.pageData},{noLoad:true}).then(async res=>{
				if(this.pageData.pageNum === 1){
					this.deploymentList = [];
					setTimeout(()=>{
						this.deploymentList = res;
					},0)
				}else{
					this.deploymentList = [...this.deploymentList,...res];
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
			// this.$refs.popup.open('center');
			// return false
			await this.$com.showLoading();
			let accountInfo = uni.getAccountInfoSync();
			let url = '';
			if(accountInfo.miniProgram.envVersion=='release'){
				//小程序正式版
				url = 'https://u113409-ac76-d25f80c2.westx.seetacloud.com:8443/uploadFile4exeModel';
			}else{
				url = 'https://u113409-8015-ff46004b.westx.seetacloud.com:8443/uploadFile4exeModel';
			}
			uni.chooseImage({
				count:1,
				extension:['jpg','png','bmp'],
				success:(re)=>{
					console.log('选择图片:',re,item.zgnr)
					uni.uploadFile({
						url:url,
						//files:re.tempFiles,
						filePath:re.tempFilePaths[0],
						name:'file',
						formData:{
							ywbh:this.ywbh,
							ywdyxh:this.ywdyxh,
							existModelId:item.zgnr,
							usertoken:this.$store.getters['moduleLogin/getToken']
						},
						success:async res=>{
							let filePath = JSON.parse(res.data).data;
							console.log(filePath)
							await this.$http.post('/model/application/prediction',{ywbh:this.ywbh,modelId:item.zgnr,filePath:filePath},{noLoad:false}).then(async r=>{
								this.predictionData = r;
								await this.$com.hideLoading();
								this.$refs.popup.open('center');
							}).catch(async err=>{
								await this.$com.hideLoading();
							})
						},
						fail:async err=>{
							await this.$com.hideLoading();
						}
					})
				},
				fail:async ()=>{
					await this.$com.hideLoading()
					this.$com.showToast('获取图片失败')
					return false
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
	.btn-item{
		margin-top: 10px;
		.r{
			display: flex;
			justify-content: center;
			align-items: center;
			.text-btn{
				margin: 0 5px;
			}
		}
	}
}
.model-input-btn{
	height: 35px;
	font-size: 14px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	min-width: 60px;
	margin: 0 5px;
}
.popup-content-container{
	width: 92vw;
	height: 87vh;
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
	.popup-content-title{
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.popup-content-content{
		width: 100%;
		height: 100%;
		overflow: hidden;
		overflow-y: scroll;
		box-sizing: border-box;
		padding: 8px;
	}
	.popup-content-btns{
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
</style>
