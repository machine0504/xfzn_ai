<template>
	<view class="content">
<!-- 		<view class="" style="padding: 16px;">
			<uni-section title="1.请对生成的贺卡进行简短描述" type="line">
				<view class="example-body">
					<uni-easyinput trim="all" type="textarea" autoHeight v-model="textCard"
						placeholder="请输入内容(仅支持中文和日常标点符号)" maxlength="200"></uni-easyinput>
				</view>
			</uni-section>
			<uni-section title="2.请选择贺卡风格和尺寸" type="line">
				<view class="example-body" style="margin-bottom: 8px;">
					<uni-data-select v-model="styleCard" :localdata="styleArr"></uni-data-select>
				</view>
				<view class="example-body">
					<uni-data-select v-model="width_height" :localdata="widthAndheight"></uni-data-select>
				</view>
			</uni-section>
			<uni-section title="3.请上传参考图(非必填项)" type="line">
				<view class="example-body">
					<uni-file-picker ref="uploadimg" limit="1" file-mediatype="image" @select="selectImg" @delete="deleteImg">
					</uni-file-picker>
				</view>
			</uni-section>
		</view>
		<button class="fww-btn-primary" type="primary" @click="submit" style="width: 80%;margin-left: 10%;">开始制作</button> -->
		<template>
			<view
				class="web-quesition-answer"
				:style="{ 'margin-bottom': index + 1 == web_select.length ? question_answer_bottom + 'px' : '8px' }"
				v-for="(item, index) in web_select"
				:key="index"
			>
				<view class="web-quesition" v-if="item.quesition">
					<view class="web-quesition-content">
						<text class="web-text-content">{{ item.quesition }}</text>
					</view>
					<view class="web-quesition-icon"><image src="../../../static/logo.png" mode="scaleToFill" style="width: 32px;height: 32px;"></image></view>
				</view>
				<view class="web-answer" :id="'item-' + index" v-if="item.answer">
					<view class="web-answer-icon"><image src="../../../static/AI.png" mode="scaleToFill" style="width: 32px;height: 32px;"></image></view>
					<view class="web-answer-content">
						<text class="web-text-content" :user-select="true">{{ item.answer }}</text>
					</view>
				</view>
				<view class="web-type" v-if="item.type=='input'">
					<view class="tag-view" v-for="(item1,index1) in tagList" :key="index1" @click="selectFn(index1)">
						<uni-tag :inverted="true" :text="item1.text" :type="item1.value?'primary':'default'"/>
					</view>
				</view>
				<view class="web-type-img" v-if="item.type=='upload'">
					<view class="example-body">
						<uni-file-picker ref="uploadimg" limit="1" file-mediatype="image" @select="selectImg" @delete="deleteImg">
						</uni-file-picker>
					</view>
				</view>
				<button v-if="item.type=='submit'" @click="submit" style="width: 80%;margin-left: 10%;margin-top: 36px;background-color: #4baffe;color: #fff;">开始制作</button>
				<button v-if="item.type=='submit'" @click="cxFn" style="width: 80%;margin-left: 10%;margin-top: 18px;background-color: #dd524d ;color: #fff;margin-bottom: 18px;">重新制作</button>
			</view>
		</template>
		<view class="bottom" v-if="inputShow">
			<view class="bt-wrap">
<!-- 				<view class="bt-input"> -->
					<view class='video-input-info'>
						<textarea v-model="textCard" maxlength="180" placeholder-style="color:#5b5b5b;font-size:18px"
							placeholder="请对生成的贺卡进行简单描述(仅支持输入中文和日常标点符号)" />
						<view class='video-input-icon'>
							<text>{{textCard.length }}/180</text>
							<text class='video-input-icon-text'>|</text>
							<view @click="deleteText">
								<image src="../../../static/del2.png" mode="scaleToFill"
									style="width: 23rpx;height: 22rpx;"></image>
							</view>
						</view>
					</view>
<!-- 					<uni-easyinput class="myinput" trim="all" type="textarea" autoHeight v-model="textCard"
					 placeholderStyle="font-size: 18px;color:#5b5b5b" placeholder="请对生成的贺卡进行简单描述(仅支持输入中文和日常标点符号)" maxlength="180" :styles="input_style"></uni-easyinput> -->
<!-- 				</view> -->
				<view class="bt-send" @click="sendText">
					发送
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				inputShow:true,
				question_answer_bottom: 56,
				web_select:[{
					answer:'欢迎使用,祝您新年快乐!'
				},{
					answer:'请在下方对所想生成的贺卡做一个简短描述,我们将通过AI为您制作精美贺卡!'
				}],
				input_style:{
					backgroundColor:'#fff',
				},
				// tagList:['中国风','卡通画','古风','未来主义','概念艺术','赛博朋克','水彩画','动漫风','二次元'],
				tagList: [
					{
						value: false,
						text: "中国风"
					},
					{
						value: false,
						text: "卡通画"
					},
					{
						value: false,
						text: "水彩画"
					},
					{
						value: false,
						text: "动漫风"
					},
					{
						value: false,
						text: "二次元"
					},
					{
						value: false,
						text: "古风"
					},
					{
						value: false,
						text: "未来主义"
					},
					{
						value: false,
						text: "概念艺术"
					},
					{
						value: false,
						text: "赛博朋克"
					}
				],
				styleCard: '中国风',
				widthAndheight:[
					{value:"360x640",text:"360x640"},
					{value:"640x360",text:"640x360"},
					{value:"512x512",text:"512x512"},
					{value:"1024x1024",text:"1024x1024"},
					{value:"1280x720",text:"1280x720"},
					{value:"720x1280",text:"720x1280"},
					{value:"2048x2048",text:"2048x2048"},
					{value:"2560x1440",text:"2560x1440"},
					{value:"1440x2560",text:"1440x2560"},
				],
				widthArr:[360,640,512,1024,1280,720,2048,2560,1440],
				width_height:'360x640',
				textCard: '',
				tempFilePaths: '',
				imgbase64:'',
				// ywbh:'',
				ywdyxh:'',
				ywxlxh:'',
				image:'',
				firstClickTag:true
			};
		},
		onLoad(option) {
			this.ywdyxh=option.ywdyxh
			this.ywxlxh=option.ywxlxh
		},
		onShow() {
			// this.$http.post('/iinew/business/getYwbh',{
			// 	llywmc:'AI创新新建',
			// 	ywxlxh:"30010110"
			// }).then(res=>{
			// 	this.ywbh=res.ywbh
			// })
		},
		methods: {
			deleteText(){
				this.textCard=''
			},
			cxFn(){
				this.textCard=''
				this.inputShow=true
				this.image=''
				this.web_select=[{
					answer:'欢迎使用,祝您新年快乐!'
				},{
					answer:'请在下方对所想生成的贺卡做一个简短描述,我们将通过AI为您制作精美贺卡!'
				}]
				this.tempFilePaths=''
				this.width_height='360x640'
				this.styleCard='中国风'
				this.firstClickTag=true
				this.tagList=[
					{
						value: false,
						text: "中国风"
					},
					{
						value: false,
						text: "卡通画"
					},
					{
						value: false,
						text: "水彩画"
					},
					{
						value: false,
						text: "动漫风"
					},
					{
						value: false,
						text: "二次元"
					},
					{
						value: false,
						text: "古风"
					},
					{
						value: false,
						text: "未来主义"
					},
					{
						value: false,
						text: "概念艺术"
					},
					{
						value: false,
						text: "赛博朋克"
					}
				]
			},
			findClosestValue(dataArray, target) {
			    let closest = dataArray[0]; // 默认将第一个元素设为最接近的
			    for (let i = 1; i < dataArray.length; i++) {
			        const diff = Math.abs(target - dataArray[i]); // 计算当前元素与目标值的
			        if (diff < Math.abs(target - closest)) { // 若差距更小则更新最接近的值
			            closest = dataArray[i];
			        }
			    }
			    return closest;
			},
			selectFn(index){
				this.tagList.forEach((v,m)=>{
					if(m==index){
						v.value=true
						this.styleCard=v.text
					}else{
						v.value=false
					}
				})
				if(this.firstClickTag){
					this.firstClickTag=false
					uni.showLoading({
						title:'正在计算'
					})
					let timer=setTimeout(()=>{
						clearTimeout(timer)
						uni.getSystemInfo({
							success: (res)=> {
								let width=res.windowWidth
								let height=res.windowHeight
								//优先满足短边展示出来
								let closest=this.findClosestValue(this.widthArr,width)
								console.log(closest)
								this.widthAndheight.forEach(v=>{
									var widthFn=this.imgFn(v.value).width
									if(widthFn==closest){
										this.width_height=v.value
									}
								})
								this.web_select.push({
									answer:`已根据您的手机屏幕计算出最佳贺卡展示效果(${this.width_height})`
								})
								this.web_select.push({
									answer:`请上传参考图(非必传)`,
									type:'upload'
								})
								this.web_select.push({
									answer:`确定信息无误,请点击开始制作`,
									type:'submit'
								})
								uni.hideLoading()
								this.$forceUpdate()
							}
						})
					},2000)
				}
			},
			sendText(){
				// this.textCard=this.regTextFn(this.textCard)
				this.textCard=this.textCard.replace(/\s+/g,'')
				this.regTextFn(this.textCard).then(res=>{
					this.textCard=res
					if(this.textCard){
						this.web_select.push({
							quesition:this.textCard,
							type:'input',
							answer:'请选择贺卡风格'
						})
						this.inputShow=false
					}
				}).catch(err=>{
					uni.showToast({
						title:err,
						icon:'error',
						duration:3000
					})
				})
				// if(this.textCard){
				// 	this.web_select.push({
				// 		quesition:this.textCard,
				// 		type:'input',
				// 		answer:'请选择贺卡风格'
				// 	})
				// 	this.inputShow=false
				// }
			},
			selectImg(e) {
				console.log(e)
				if (e.tempFiles[0].size<(1024*1024*10)) {
					if(e.tempFiles[0].image.width>=15&&e.tempFiles[0].image.width<=8192&&e.tempFiles[0].image.height>=15&&e.tempFiles[0].image.height<=8192){
						this.tempFilePaths = e.tempFilePaths[0]
						uni.getFileSystemManager().readFile({
							filePath: this.tempFilePaths,
							encoding: 'base64',
							success: (base64Res) => {
								this.imgbase64 = 'data:image/jpeg;base64,' + base64Res.data;
								console.log('图片的Base64:', this.imgbase64);
								// 如果需要将Base64格式的图片显示在页面上，可以将imgPath替换为Base64数据
								// this.imgPath = base64Data;
							},
							fail: (err) => {
								uni.showToast({
									title: '转换Base64失败',
									icon: 'none',
									duration: 3000
								})
							},
						});
					}else{
						uni.showToast({
							title:'图片宽高应在15-8192之间',
							icon:'error',
							duration:3000
						})
						this.$refs.uploadimg.clearFiles()
					}
				} else {
					uni.showToast({
						title:'图片大小应小于10M',
						icon:'error',
						duration:3000
					})
					this.$refs.uploadimg.clearFiles()
				}
			},
			deleteImg(){
				this.tempFilePaths=''
			},
			//输入描述 正则校验
			regTextFn(str){
				return new Promise((resolve,reject)=>{
					if(/[a-zA-Z]/.test(str)){
						reject('请不要输入英文') 
					}else{
						if(/\d/.test(str)){
							reject('请不要输入数字') 
						}else{
							if(str.length>180){
								reject('长度限制180')
							}else{
								var regex = /[^\u4E00-\u9FA5，？！；。,?!;.""“”]/g;
								var result = str.replace(regex, "");
								resolve(result) 
							}
						}
					}
				})
			},
			//处理图片尺寸
			imgFn(widthAndheight){
				let obj={}
				obj.width=Number(widthAndheight.split('x')[0])
				obj.height=Number(widthAndheight.split('x')[1])
				return obj
			},
			submit() {
				if (this.tempFilePaths) {
					uni.getFileSystemManager().readFile({
						filePath: this.tempFilePaths,
						encoding: 'base64',
						success: (base64Res) => {
							const base64Data = 'data:image/jpeg;base64,' + base64Res.data;
							console.log('图片的Base64:', base64Data);
							// 如果需要将Base64格式的图片显示在页面上，可以将imgPath替换为Base64数据
							// this.imgPath = base64Data;
							// this.textCard=this.regTextFn(this.textCard)
							if(this.textCard){
								let width=this.imgFn(this.width_height).width
								let height=this.imgFn(this.width_height).height
								console.log(this.textCard,width,height,this.styleCard)
								this.$http.post('/business/greetingCard/createCard',{
									text:this.textCard,
									style:this.styleCard,
									width:width,
									height:height,
									// ywbh:this.ywbh,
									ywdyxh:this.ywdyxh,
									ywxlxh:this.ywxlxh,
									image:base64Data
								}).then(response=>{
									uni.showModal({
										title:'提示',
										content:'贺卡正在生成中,请稍等一分钟再查看',
										showCancel:false,
										success: (response1) => {
											if(response1.confirm){
												uni.redirectTo({
													url:'/pages/subPackages/myAssets/index'
												})
											}
										}
									})
								})
							}else{
								uni.showToast({
									title:'描述不能为空',
									icon:'error',
									duration:3000
								})
							}
						},
						fail: (err) => {
							uni.showToast({
								title: '转换Base64失败',
								icon: 'none',
								duration: 3000
							})
						},
					});
				} else {
					// this.textCard=this.regTextFn(this.textCard)
					console.log(this.textCard)
					if(this.textCard){
						let width=this.imgFn(this.width_height).width
						let height=this.imgFn(this.width_height).height
						console.log(this.textCard,width,height,this.styleCard)
						this.$http.post('/business/greetingCard/createCard',{
							text:this.textCard,
							style:this.styleCard,
							width:width,
							height:height,
							// ywbh:this.ywbh,
							ywdyxh:this.ywdyxh,
							ywxlxh:this.ywxlxh,
							image:this.image
						}).then(response=>{
							uni.showModal({
								title:'提示',
								content:'贺卡正在生成中,请稍等一分钟再查看',
								showCancel:false,
								success: (response1) => {
									if(response1.confirm){
										uni.redirectTo({
											url:'/pages/subPackages/myAssets/index'
										})
									}
								}
							})
						})
					}else{
						uni.showToast({
							title:'描述不能为空',
							icon:'error',
							duration:3000
						})
					}
				}
			}
		}
	};
</script>

<style lang="scss" scoped>
	.wrap{
		height: 150px;
		border: 1px dashed #ccc;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
	}
	.content{
		background-color: #eeeeee;
		min-height: 100vh;
		.web-quesition-answer {
			padding-top: 16px;
			// margin-bottom: 56px;
			.web-quesition {
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
				justify-content: flex-end;
				.web-quesition-icon {
					width: 15%;
					display: flex;
					justify-content: space-around;
					align-items: center;
				}
				.web-quesition-content {
					// width: 84%;
					max-width: 80%;
					margin-right: 1%;
					// text-align: end;
					color: #ffffff;
					padding: 10px;
					background-color: #2196f3;
					border-radius: 5px;
					.web-text-content {
						display: block;
					}
				}
			}
			.web-answer {
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
				margin-top: 8px;
				.web-answer-icon {
					width: 15%;
					display: flex;
					justify-content: space-around;
					align-items: center;
				}
				.web-answer-content {
					max-width: 80%;
					margin-right: 1%;
					// text-align: end;
					padding: 10px;
					background-color: #ffffff;
					border-radius: 5px;
					.web-text-content {
						display: block;
					}
				}
			}
			.web-type{
				display: flex;
				flex-wrap: wrap;
				.tag-view{
					padding: 8px 16px;
				}
			}
			.web-type-img{
				width: 100%;
				.example-body {
					margin-right: 10px;
					margin-top: 10px;
					margin-left: 10px;
					background-color: #fff;
				}
			}
		}
		.bottom{
			position: fixed;
			bottom: 0;
			width: 100%;
			.bt-wrap{
				display: flex;
				flex-wrap: nowrap;
				height: auto;
				.video-input-info {
					width: 80%;
					position: relative;
				
					textarea {
						padding-left: 20rpx;
						padding-right: 20rpx;
						padding-top: 28rpx;
						padding-bottom: 28rpx;
						box-sizing: border-box;
						height: 252rpx;
						width: 100%;
						background: #ffffff;
						border-radius: 10rpx;
						color: #000000;
						font-size: 18px;
					}
				
					.video-input-icon {
						position: absolute;
						bottom: 28rpx;
						right: 20rpx;
						font-size: 20rpx;
						height: 30rpx;
						display: flex;
						align-items: center;
						color: #5b5b5b;
						z-index: 10000;
					}
				
					.video-input-icon-text {
						margin-left: 16rpx;
						margin-right: 16rpx;
					}
				}
				.bt-input{
					width: 80%;
					height: 100px;
					background-color: #fff;
					padding: 8px;
					.uni-easyinput__content-textarea{
						font-size: 18px !important;
					}
					.myinput{
						font-size: 18px !important;
					}
				}
				.bt-send{
					width: 20%;
					height: 252rpx;
					text-align: center;
					line-height: 252rpx;
					font-size: 18px;
					color: #fff;
					background-color: #4baffe;
					border-radius: 5px;
				}
			}
		}
	}
</style>