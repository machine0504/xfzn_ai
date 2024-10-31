<template>
	<view class="page-view">
		<view class="img-result-view">
			<view class="img-view" :class="{'scan-animation':isIdentification&&imgsrc}">
				<image v-if="imgsrc" class="dish-image" :src="imgsrc" mode="heightFix" @click="previewImage"></image>
				<uni-icons v-else type="image" size="100" color="#999" v-if=""></uni-icons>
			</view>
			<view class="result-view">
				<view class="result-title">
					<text>识别结果:</text>
				</view>
				<template v-if="ywxlxh==='30010113'">
					<view class="result-item">
						<view class="l" style="font-weight: 500;">菜品名称</view>
						<view class="r" style="font-weight: 500;">热量(大卡/100g)</view>
					</view>
					<view class="result-item">
						<view class="l">{{resultData[0].name?resultData[0].name:'未知'}}</view>
						<view class="r">{{resultData[0].has_calorie?resultData[0].calorie:'未知'}} <image src="@/static/kll.png" mode="scaleToFill"></image></view>
					</view>
					<view class="result-description">
						<view class="t">描述:<text style="color: #999;font-size: 12px;">(来自百度百科)</text></view>
						<view class="b">{{resultData[0].baike_info.description?resultData[0].baike_info.description:'暂无描述'}}</view>
					</view>
				</template>
				<template v-else-if="ywxlxh==='30010112'">
					<view v-if="ywbh" style="display: flex;justify-content: center;align-items: center;width: 100%;">{{resultData[0].name}}</view>
					<view v-else style="display: flex;justify-content: center;align-items: center;width: 100%;">请先上传图片</view>
				</template>
			</view>
		</view>
		<view class="btns-view">
			<button class="fww-btn-primary btn-item" type="primary" :disabled="isIdentification" @click="chooseImage">
				<template v-if="isIdentification">正在识别</template>
				<template v-else><uni-icons type="upload" size="18" color="#ffffff" style="margin-right: 2px;line-height: 16px;"/> 上传图片</template>
			</button>
			<button class="fww-btn-success btn-item" type="success" open-type="share" v-if="!isIdentification&&ywbh">
				<uni-icons type="redo" size="18" color="#ffffff" style="margin-right: 2px;;line-height: 16px;"/> 分享好友
			</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			imgsrc:'',
			ywdyxh:'',
			ywxlxh:'',
			ywbh:'',
			ywdy:{},
			resultData:[],
			isIdentification:false
		};
	},
	onShareAppMessage(){
		return{
			title:`${this.$com.xcxName()}-${this.ywdy.hdmc?this.ywdy.hdmc:'A I 识别'}`,
			path:`/pages/subPackages/ai-Identification/index?ywbh=${this.ywbh}`
		}
	},
	async onLoad(opt) {
		await this.$onLaunched;
		console.log('接受的参数opt',opt)
		await this.$com.showLoading();
		if(opt.ywbh){
			this.ywbh = opt.ywbh;
			await this.getDetailFn();
		}else{
			this.ywdyxh = opt.ywdyxh;
			this.ywxlxh = opt.ywxlxh;
			await this.getZjlbByYwdyxh();
		}
	},
	methods:{
		//获取业务定义
		async getZjlbByYwdyxh(){
			await this.$http.post('/iinew/file/getZjlbByYwdyxh',{ywdyxh:this.ywxlxh}).then(async res=>{
				this.ywdy = res[0];
				uni.setNavigationBarTitle({
					title: this.ywdy.hdmc?this.ywdy.hdmc:'A I 识别'
				});
			})
		},
		chooseImage(){
			if(this.isIdentification){
				this.$com.showToast('正在识别图片')
				return false
			}
			this.$com.showLoading()
			//选择图片
			uni.chooseImage({
				count:1,
				extension:['jpg','png','bmp'],
				success:(res)=>{
					console.log('选择图片:',res)
					if(!res.tempFilePaths||!res.tempFilePaths[0]){
						this.$com.hideLoading()
						this.$com.showToast('获取图片失败')
						return false
					}
					let size = res.tempFiles[0].size;
					if(size>1024*1024*4){
						this.$com.hideLoading()
						this.$com.showToast('图片大小不能大于4M')
						return false
					}
					//获取图片信息
					uni.getImageInfo({
						src:res.tempFilePaths[0],
						success:(re)=>{
							console.log('获取图片信息:',re)
							if(re.width<15||re.width>4096||re.height<15||re.height>4096){
								this.$com.hideLoading()
								this.$com.showToast('图片尺寸应在15-4096像素之间')
								return false
							}
							//转换为base64
							uni.getFileSystemManager().readFile({
								filePath: re.path,
								encoding: 'base64',
								success: async(r) => {
									console.log('转换为base64:',r)
									await this.uploadFn({
										imgdata:r.data,
										suffix:re.type,
										path:re.path
									})
								},
								fail: () => {
									this.$com.hideLoading()
									this.$com.showToast('图片转换失败')
									return false
								},
							})	
						},
						fail:()=>{
							this.$com.hideLoading()
							this.$com.showToast('获取图片信息失败')
							return false
						}
					})	
				},
				fail:()=>{
					this.$com.hideLoading()
					this.$com.showToast('获取图片失败')
					return false
				}
			})
		},
		previewImage(){
			console.log('预览图片',this.imgsrc,this.ywbh)
			if(this.isIdentification){
				this.$com.showToast('正在识别图片')
				return false
			}
			if(this.imgsrc&&this.ywbh){
				uni.previewImage({
					urls:[this.imgsrc]
				})
			}
		},
		//上传图片
		async uploadFn(data){
			this.ywbh = '';
			this.resultData = [];
			this.imgsrc = data.path;
			await this.$com.hideLoading();
			this.isIdentification = true;
			await this.$http.post('/iinew/file/uploadAndCreateHd',{...data,...{ywdyxh:this.ywdyxh,ywxlxh:this.ywxlxh,wjmc:this.ywdy.wjmc}},{noLoad:true,noHandle:true}).then(async res=>{
				console.log(res)
				this.ywbh = res.ywbh;
				await this.dishSubmitFn({
					ywbh:res.ywbh,
					ywdyxh:res.ywdyxh,
					url:res.zjlj
				})
			}).catch(async err=>{
				console.log(779,err)
				this.isIdentification = false;
				await this.$com.showToast('上传图片失败')
			})
		},
		//识别
		async dishSubmitFn(data){
			this.isIdentification = true;
			let url ='';
			if(this.ywxlxh==='30010113'){
				url = '/dish/submit';
			}else if(this.ywxlxh==='30010112'){
				url = '/business/coverQuilt/inspect';
			}
			await this.$http.post(url,{...data,...{}},{noLoad:true,noHandle:true}).then(async res=>{
				this.resultData = res;
				this.isIdentification = false;
			}).catch(async err=>{
				console.log(77777)
				this.isIdentification = false;
				await this.$com.showToast('识别图片失败')
			})
		},
		//获取详情
		async getDetailFn(){
			await this.$http.post('/iinew/business/queryAiBusinessInfo',{ywbh:this.ywbh}).then(async res=>{
				this.imgsrc = res.zjlj;
				this.resultData = JSON.parse(res.zgnr);
				this.isIdentification = false;
				this.ywdyxh = res.ywdyxh;
				this.ywxlxh = res.ywxlxh;
				this.ywdy = res;
				uni.setNavigationBarTitle({
					title: this.ywdy.hdmc?this.ywdy.hdmc:'A I 识别'
				});
				await this.$com.hideLoading();
			})	
		}
	}
};
</script>

<style lang="scss" scoped>
.page-view {
	width: 100%;
	min-height: 100vh;
	position: relative;
	padding:10px 10px 60px;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
}
.img-result-view{
	width: 100%;
	flex: 1;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	.img-view{
		width: 100%;
		height: 45vh;
		display: flex;
		justify-content: center;
		align-items: center;
		position: relative;
		image{
			width: 100%;
			height: 100%;
			border-radius: 4px;
		}		
	}
	.result-view{
		width: 100%;
		padding: 10px;
		background-color: #fff;
		border-radius: 4px;
		box-sizing: border-box;
		margin-top: 20px;
		.result-title{
			font-size: 18px;
			color: $success;
		}
		.result-item{
			display: flex;
			justify-content: space-between;
			align-items: center;
			min-height: 30px;
			.l{
				flex: 1;
				margin-right: 8px;
				display: flex;
				justify-content: center;
				align-items: center;
			}
			.r{
				flex: 1;
				margin-left: 8px;
				display: flex;
				justify-content: center;
				align-items: center;
				flex-wrap: nowrap;
				image{
					width: 20px;
					height: 20px;
					margin-left: 6px;
				}
			}
		}
		.result-description{
			.t{
				font-size: 16px;
				color: $primary;
				line-height: 30px;
			}
			.b{
				text-indent: 20px;
				font-size: 14px;
				line-height: 18px;
			}
		}
	}
}
.btns-view{
	position: fixed;
	bottom:0;
	left: 0;
	right: 0;
	padding: 10px 0;
	background-color: #fff;
	display: flex;
	justify-content: space-between;
	align-items: center;
	.btn-item{
		flex: 1;
		margin: 0 10px;
		font-size: 16px;
	}
}
.dish-image{
	position: relative;
	&::after{
		content: "点击查看原图";
		position: absolute;
		right: 0;
		bottom: 0;
		background: rgba(0,0,0,0.5);
		color: #fff;
		padding: 2px 5px;
		font-size: 12px;
		border-radius: 2px;
	}
}
.scan-animation{
	position: relative;
	&::after{
		content: "";
		position: absolute;
		left: 8px;
		right: 8px;
		top: 1%;
		height: 1px;
		background-color: $success;
		box-shadow: 0 0 4px 2px $success;
		animation: scanAnimation 2.6s cubic-bezier(0.49, 0.13, 0.51, 0.86) infinite alternate;
	}
}
@keyframes scanAnimation{
	0%{ top: 2%; }
	100%{ top: 98%; }
}
</style>
