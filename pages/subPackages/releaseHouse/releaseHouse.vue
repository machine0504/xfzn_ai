<template>
	<view>
		<view v-if="state==1">
			<view class='fww-release'>
				<view class='fww-release-title'>
					<view class='fww-release-user'>
						<view class="fww-release-user-img">
							<view class="fww-release-user-img-box">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/avtar.png" mode="scaleToFill"></image>
							</view>
						</view>
						<view class="fww-release-user-name">
							{{grInfo.grqch}}
						</view>
					</view>
				</view>
				<view class='fww-release-house'>
					<view class='fww-release-house-content'>
						<view class='fww-release-house-title'>
							暂无已发布房源信息!
						</view>
						<view class='fww-release-house-info'>
							<view>产权号</view>
							<view></view>
						</view>
						<view class='fww-release-house-info'>
							<view>不动产单元号</view>
						</view>
						<view class='fww-release-house-button'>
							<view class='fww-release-house-bt'>查看详情</view>
						</view>
					</view>
				</view>
			    <view class='fww-release-newinfo'>
					<view class='fww-release-newinfo-click' @click='ocrFcz'>上传不动产权证书</view>
				</view>
			</view>
		</view>
		<view v-if="state==2">
			<view class='fww-release'>
			<view class="fww-forms">
				<view class='fww-release-title'>
					<view class='fww-release-user'>
						<view class="fww-release-user-img">
							<view class="fww-release-user-img-box">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/avtar.png" mode="scaleToFill"></image>
							</view>
						</view>
						<view class="fww-release-user-name">
							{{grInfo.grqch}}
						</view>
					</view>
				</view>
				<view class='fww-release-house-two'>
					<view class='fww-release-house-content-two'>
					   <uni-forms ref="form" :modelValue="formData">
					   	<template>
					   		<uni-section title="房屋信息" type="line" class="fww-section"></uni-section>
					   		<view class="uni-px-3">
					   			<uni-forms-item name="zjhm">
					   				<fww-input type="digit" label="坐落" v-model="info.zl" ></fww-input>
					   			</uni-forms-item>
					   			<uni-forms-item name="zjhm">
					   				<fww-input type="digit" label="不动产单元号" v-model="info.bdcdyh" ></fww-input>
					   			</uni-forms-item>
					   			<uni-forms-item name="zjhm">
					   				<fww-input type="digit" label="建筑面积" v-model="info.mj" ></fww-input>
					   			</uni-forms-item>
					   			<uni-forms-item name="zjhm">
					   				<fww-input type="digit" label="房屋用途" v-model="info.yt" ></fww-input>
					   			</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="总层数" v-model="info.cs" ></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="所在楼层" v-model="info.cs" ></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="房屋户型" v-model="info.hx" ></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="房屋售价" v-model="info.cjjg" ></fww-input>
								</uni-forms-item>
					   		</view>
					   	</template>
					   </uni-forms>
					
				    </view>
			    </view>
				<view class='fww-button-view'>
					  <button  clsss='submit-button' :disabled='validate' @click='createHouse'>发布房源</button>
				</view>
				</view>
		    </view>
			</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				state:1,
				grInfo:{},
				info:{},
				datainfo:{}
			}
		},
		mounted() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		},
		methods: {
			ocrFcz(){
				uni.chooseImage({
					count: 1, // 选择图片的数量，默认为1
					sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
					success: (res) => {
					  // tempFilePath可以作为img标签的src属性显示图片
					  const tempFilePath = res.tempFilePaths[0];
						// 使用uni.getFileSystemManager().readFile将图片转为Base64
						/*仅小程序能用*/
						uni.getFileSystemManager().readFile({
						  filePath: tempFilePath,
						  encoding: 'base64',
						  success: async (base64Res) => {
							await this.$com.showLoading();
							const base64Data = 'data:image/jpeg;base64,' + base64Res.data;
							// 如果需要将Base64格式的图片显示在页面上，可以将imgPath替换为Base64数据
							// this.imgPath = base64Data;
							await this.$http.post('/bdcqzOrc/bdcqzOrc',{
								bdctpstr:base64Res.data
							}).then(async res=>{
								await this.$com.hideLoading();
								console.log(res)
								this.info.bdcdyh=res.bdcdyh
								this.info.zl=res.zl
								this.info.mj=res.mj,
								this.info.qllx=res.qllx,
								this.info.qlrxm=res.qlrxm,
								this.info.qlxz=res.qlxz,
								this.info.yt=res.yt,
								this.info.syqx=res.syqx,
								this.info.gyqk=res.gyqk,
								this.info.qlqtzk=res.qlqtzk
								this.state = 2
							}).catch(async error=>{
								await this.$com.hideLoading();
								await this.$com.showModal(`${error}`);
							})
						  },
						  fail: (err) => {
							uni.showToast({
								title:'转换Base64失败',
								icon:'none',
								duration:3000
							})
						  },
						});
					},
				})
			},
			createHouse(){
				if(!this.validate(this.info)){
					this.$com.showToast('请将数据填写正确!')
					return false
				}
				
				let validate = true
				if(!validate){
					return false
				}
				this.datainfo.ywxh = '80020'
				this.datainfo.hd = {
					ywxlxh:'80010'
				}
				this.datainfo.jd_f = {
					zhlist:[{
						hlist:[{
							
						}]
					}]
				}
				this.datainfo.jd_gr = [{
					grlb:'受让方',
					js:'受让方',
					zjhm:this.grInfo.zjhm,
					grqch:this.grInfo.grqch,
					lxdh:this.grInfo.lxdh,
					dz:this.grInfo.dz,
					qllb:'所有权',
				}]
				this.datainfo.jd_ql = {syq:[
					{
						cjjg: this.info.cjjg,
						grqch: this.grInfo.grqch,
						zjhm:this.grInfo.zjhm,
				    }
				]}
				let qlobj = 
				this.datainfo.jd_f.zhlist[0].hlist[0].hdjdydm = this.info.bdcdyh
				this.datainfo.jd_f.zhlist[0].hlist[0].zl = this.info.zl
				this.datainfo.jd_f.zhlist[0].hlist[0].jzmj = this.info.jzmj
				this.datainfo.jd_f.zhlist[0].hlist[0].hx = this.info.hx
				this.datainfo.jd_f.zhlist[0].hlist[0].ghyt = this.info.yt
				this.$http.post('/v2/business/saveData',{...this.datainfo}).then(res=>{
					console.log(res)
				})
			},
			validate(obj){
				let validate = true
				for(let i in obj){
					if(obj[i] == ''|| obj[i]==null || obj[i]==undefined){
						validate = false
					}
				}
				
				return validate
			},
			
		}
	      
	}
</script>

<style lang="scss" scoped>
.fww-release{
	
	height: 100vh;
	width: 100vw;
	overflow: hidden;
	.fww-release-title{
		height: 13vh;
		width: 100%;
		background: #4a90ff;
		.fww-release-user{
			padding-left: 10px;
			height: 10vh;
			width: 100%;
			display: flex;
			align-items: center;
			.fww-release-user-name{
				font-size: 14px;
				margin-left: 14px;
				color: #f7ffff;
			}
			.fww-release-user-img{
				width: 6vh;
				height: 6vh;
				background-color: #fff;
				border-radius: 50%;
				display: flex;
				align-items: center;
                justify-content: center;
				.fww-release-user-img-box{
					width: 4vh;
					height: 4vh;
				}
			}
		}
	}
	.fww-release-house{
		height: 22vh;
		width: 100%;
		padding-left: 10px;
		padding-right: 10px;
		-webkit-box-sizing: border-box;
		margin-top: -20px;
		.fww-release-house-content{
			height: 100%;
			width: 100%;
			background: #ffffff;
			border-radius: 10px;
			.fww-release-house-title{
				height: 6vh;
				width: 100%;
				border-bottom: 1px solid #efefef;
				display: flex;
                align-items: center;	
			    padding-left: 10px;
				color: #111111;
				font-size: 16px;
				font-weight: bold;
			}
			.fww-release-house-info{
				height: 3vh;
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 14px;
				color: #111111;
				margin-top: 1vh;
				padding-left: 10px;
				padding-right: 10px;
				box-sizing: border-box;
			}
			.fww-release-house-button{
				height: 3vh;
				width: 100%;
				display: flex;
				align-items: center;
				justify-content:flex-end;
				font-size: 14px;
				color: #111111;
				margin-top: 1vh;
				padding-left: 10px;
				padding-right: 10px;
				box-sizing: border-box;
				.fww-release-house-bt{
					height: 24px;
					background: #f7f7f7;
					width: 120rpx;
					border: 1px solid #cacaca;
					display: flex;
                    align-items: center;
					justify-content: center;
					font-size: 14px;
					border-radius: 5px;
					color: #b0b0b0;
				}
			}
		}
	
	}
    .fww-release-newinfo{
		margin-top: 30vh;
		height: 10vh;
		width: 100%;
		padding-left: 20px;
		padding-right: 20px;
		display:flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		.fww-release-newinfo-click{
			width: 100%;
			height: 44px;
			box-sizing: border-box;
			border: 1px solid #3e75ea;
			color:  #3e75ea;
			font-size: 16px;
			text-align: center;
			line-height: 40px;
			border-radius: 5px;
		}
	}
	.fww-release-house-two{
		height: 70vh;
		width: 100%;
		padding-left: 10px;
		padding-right: 10px;
		-webkit-box-sizing: border-box;
		margin-top: -20px;
		box-sizing: border-box;
		overflow: auto;
		.fww-release-house-content-two{
			height: 100%;
			width: 100%;
			background: #ffffff;
			border-radius: 10px;
			padding-left: 10px;
			box-sizing: border-box;
			padding-right: 10px;}
			}
	.fww-button-view{
		margin-left: 4.26vw;
		margin-right:  4.26vw;
		margin-top: 4vh;
		button{
			background: #6D9BFF;
			border-radius: 6px 6px 6px 6px;
			border: none;
			color: #FFFFFF;
		}
		
	}
}
</style>
