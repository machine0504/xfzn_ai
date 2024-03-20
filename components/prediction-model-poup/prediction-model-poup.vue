<template>
	<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
		<view class="popup-content-container">
			<view class="popup-content-title">
				<view style="flex: 1; white-space: nowrap; display: flex; justify-content: center; align-items: center; letter-spacing: 0px">{{ poupData.modelid }}</view>
			</view>
			<view class="popup-content-content">
				<view class="popup-content-data">
					<template v-if="predictionObj.ywxlxh==='30010121'">
						<image class="img" :src="poupData.inputData" @click="previewImage(poupData.inputData)"></image>
					</template>
					<template v-else-if="predictionObj.ywxlxh==='30010122'">
						<voice-play ref="voicePlayRef"></voice-play>
					</template>
					
				</view>
				<view class="popup-content-result">
					<view class="popup-content-result-t">测试结果</view>
					<view class="popup-content-result-b">{{ poupData.max_label }}</view>
				</view>
			</view>
			<view class="popup-content-btns">
				<button class="fww-btn-error model-input-btn" style="flex: 1" type="error" @click="closePopupFn">关闭</button>
				<button v-if="!isSy" class="fww-btn-primary model-input-btn" style="flex: 2" type="primary" @click="predictionFn(predictionObj)">再试一次</button>
			</view>
		</view>
	</uni-popup>
</template>

<script>
	import newUploadList from '@/common/newUploadList.js';
	export default{
		components: {},
		data(){
			return{
				isSy:false,
				predictionObj:{
					ywbh:'',
					ywxlxh:'',
					modelid:'',
				},
				poupData: {
					inputData: '',
					max_label: '',
					modelid: ''
				},
			}
		},
		methods:{
			//预测
			async predictionFn(predictionData) {
				if(!predictionData.ywbh||!predictionData.ywxlxh||!predictionData.modelid){
					console.error('predictionFn,执行缺少参数!')
					this.$com.showToast('缺少参数!')
					return false;
				}
				if(predictionData.isSy===true){
					this.isSy = true;
				}
				await this.$com.showLoading();
				this.predictionObj = predictionData;
				console.log(this.predictionObj)
				if(this.predictionObj.ywxlxh==='30010121'){
					await newUploadList.changeFile('img').then(async (imgBase64) => {
							await this.uploadAndpredictionFn(imgBase64)
						}).catch(async (err) => {
							console.log('获取数据错误:', err);
							await this.$com.hideLoading();
						});
				}else if(this.predictionObj.ywxlxh==='30010122'){
					newUploadList.changeFile('sound',`type=sound`);
					uni.$once('soundData',async imgBase64=>{
						if(imgBase64){
							await this.uploadAndpredictionFn(imgBase64)
						}else{
							await this.$com.hideLoading();
						}					
					})
				}
				
			},
			//上传数据并测试
			async uploadAndpredictionFn(imgBase64,callBack){
				let postData = {
					_token: this.$store.getters['moduleLogin/getToken'],
					ywbh: this.predictionObj.ywbh,
					ywdyxh: this.predictionObj.ywxlxh,
					existModelId: this.predictionObj.modelid,
					file_base64: imgBase64[0].filecontent,
					file_extension: imgBase64[0].filetype
				};
				await this.$com.showLoading();
				await this.$api.uploadFile4exeModelV2(postData, { noLoad: false }).then(async (r) => {
						await this.$api.prediction({ ywbh: this.predictionObj.ywbh, modelId: this.predictionObj.modelid, filePath: r }, { noLoad: false }).then(async (res) => {
								this.poupData = res;
								this.poupData.modelid = this.predictionObj.modelid;
								await this.$com.hideLoading();
								if(this.predictionObj.ywxlxh==='30010122'){
									if(this.$refs.voicePlayRef){
										this.$refs.voicePlayRef.voiceSrc = this.poupData.inputData;
										this.$refs.voicePlayRef.init();
									}
								}
								this.$refs.popup.open('center');
								if(this.predictionObj.callBack){this.predictionObj.callBack()}
							}).catch(async (err) => {
								await this.$com.hideLoading();
							});
					}).catch(async (err) => {
						await this.$com.hideLoading();
					});
			},
			//关闭弹框
			closePopupFn() {
				if(this.$refs.voicePlayRef){
					this.$refs.voicePlayRef.destroyFn();
				}
				this.$refs.popup.close();
			},
			//预览图片
			previewImage(imgsrc) {
				if (!imgsrc) {
					return false;
				}
				uni.previewImage({
					urls: [imgsrc]
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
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
			.popup-content-data {
				flex: 1;
				position: relative;
				width: 100%;
				box-sizing: border-box;
				display: flex;
				justify-content: center;
				align-items: center;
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
		width: 80%;
		max-width: 80%;
		margin: 0 5px;
	}
</style>