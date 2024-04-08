<template>
	<view>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="popup-content-title">
					<view style="flex: 1; white-space: nowrap; display: flex; justify-content: center; align-items: center; letter-spacing: 0px">{{ poupData.modelid }}</view>
				</view>
				<view class="popup-content-content">
					<view class="popup-content-result">
						<view class="popup-content-content-title popup-content-result-t">
							<text class="hx"></text>
							<text class="t">推理结果</text>
							<text class="hx"></text>
						</view>
						<view class="popup-content-result-b">
							<text class="popup-content-result-label">{{ poupData.max_label }}</text>
						</view>
					</view>
				
					<view class="popup-content-data">
						<view class="popup-content-content-title">
							<text class="hx"></text>
							<text class="t">推理数据</text>
							<text class="hx"></text>
						</view>
						<view class="popup-content-content-data">
							<template v-if="predictionObj.ywxlxh==='30010121'">
								<image class="img" :src="poupData.inputData" @click="previewImage(poupData.inputData)"></image>
							</template>
							<template v-else-if="predictionObj.ywxlxh==='30010122'">
								<voice-play ref="voicePlayRef"></voice-play>
							</template>
						</view>
					</view>
				</view>
				<view class="popup-content-btns">
					<button class="fww-btn-error model-input-btn" style="flex: 1" type="error" @click="closePopupFn">关闭</button>
					<button v-if="!isSy" class="fww-btn-primary model-input-btn" style="flex: 2" type="primary" @click="predictionFn(predictionObj)">再试一次</button>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="popupRecord" background-color="transparent" :is-mask-click="false">
			<view style="width: 100%;display: flex;justify-content: center;align-items: center;margin-bottom: 150px;">
				<nb-voice-record class="bit-nb-voice-record" popupDefaultTips="松手完成录音" :recordOptions="recordOptions" @startRecord="startRecordFn" @endRecord="endRecordFn" @cancelRecord="cancelRecordFn"></nb-voice-record>
			</view>
		</uni-popup>
	</view>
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
				recordOptions:{
					duration:600000,
					format:'mp3'
				}
			}
		},
		methods:{
			//开始录音
			startRecordFn(e){
				console.log('开始录音',e)
			},
			//完成录音
			async endRecordFn(e){
				console.log('完成录音',e)
				await this.$com.showLoading();
				this.$refs.popupRecord.close();
				uni.getFileSystemManager().readFile({
					filePath:e.tempFilePath,
					encoding: 'base64',
					success: async (base64Res) => {
						await this.uploadAndpredictionFn([{
							filecontent:base64Res.data,
							filetype:this.recordOptions.format?this.recordOptions.format:'aac',
						}])
					},
					fail:async err=>{
						await this.$com.hideLoading();
					}
				})
			},
			//取消录音
			cancelRecordFn(e){
				console.log('取消录音',e)
				this.$refs.popupRecord.close();
			},
			//预测
			async predictionFn(predictionData) {
				if(this.$refs.voicePlayRef){
					this.$refs.voicePlayRef.stopFn();
				}
				if(!predictionData.ywbh||!predictionData.ywxlxh||!predictionData.modelid){
					console.error('predictionFn,执行缺少参数!')
					this.$com.showToast('缺少参数!')
					return false;
				}
				if(predictionData.isSy===true){
					this.isSy = true;
				}
				this.predictionObj = predictionData;
				console.log(this.predictionObj)
				if(this.predictionObj.ywxlxh==='30010121'){
					await this.$com.showLoading();
					await newUploadList.changeFile('img').then(async (imgBase64) => {
							await this.uploadAndpredictionFn(imgBase64)
						}).catch(async (err) => {
							console.log('获取数据错误:', err);
							await this.$com.hideLoading();
						});
				}else if(this.predictionObj.ywxlxh==='30010122'){
					uni.showActionSheet({
						itemList: ['录音', '上传音频文件'],
						success: async(res)=>{
							if(res.tapIndex==0){
								this.$refs.popupRecord.open('bottom');
							}else if(res.tapIndex==1){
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
						fail:async(res)=>{
							await this.$com.hideLoading();
						}
					});	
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
		height: 89vh;
		min-width: 300px;
		max-width: 600px;
		margin-top: -3vh;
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
			border-bottom: 1px solid #eee;
		}
		.popup-content-content {
			width: 100%;
			height: 100%;
			overflow: hidden;
			overflow-y: scroll;
			box-sizing: border-box;
			padding: 10px;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			.popup-content-content-title{
				width: 100%;
				display: flex;
				justify-content: center;
				align-items: center;
				font-size: 18px;
				letter-spacing: 2px;
				line-height: 35px;
				.t{
					padding: 0 5px;
					white-space: nowrap;
					text-shadow: 0 3px 5px #4baffe;
				}
				.hx{
					width: 26%;
					height: 0;
					border-top: 1px solid #dbdbdb;
					box-shadow: 0 3px 5px #4baffe;
				}
			}
			.popup-content-data {
				flex: 1;
				position: relative;
				width: 100%;
				box-sizing: border-box;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				.popup-content-content-data{
					width: 100%;
					flex: 1;
					margin-top: 30px;
					display: flex;
					justify-content: center;
					align-items: center;
					.img {
						width: 80%;
						height: 100%;
						&::after {
							content: '点击查看原图';
							position: absolute;
							right: 0;
							top: 0;
							background: rgba(0, 0, 0, 0.5);
							color: #fff;
							padding: 2px 5px;
							font-size: 12px;
							border-radius: 2px;
						}
					}
				}	
			}
			.popup-content-result {
				width: 100%;
				height: 15vh;
				min-height: 100px;
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				align-items: center;
				.popup-content-result-t {
					
				}
				.popup-content-result-b {
					width: 100%;
					flex: 1;
					display: flex;
					justify-content: center;
					align-items: center;
					.popup-content-result-label{
						display: flex;
						justify-content: center;
						align-items: center;
						background-color: #4baffe;
						color: #fff;
						border-radius: 4px;
						margin:5px;
						padding: 5px 8px;
						min-width: 100px;
						font-size: 18px;
						word-break: break-all;
					}
				}
			}
		}
		.popup-content-btns {
			width: 100%;
			box-sizing: border-box;
			min-height: 51px;
			display: flex;
			justify-content: center;
			align-items: center;
			border-top: 1px solid #eee;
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