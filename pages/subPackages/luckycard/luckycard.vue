<template>
	<view class="content">
		<uni-section title="1.请对生成的贺卡进行简短描述" type="line">
			<view class="example-body">
				<uni-easyinput trim="all" type="textarea" autoHeight v-model="textCard"
					placeholder="请输入内容"></uni-easyinput>
			</view>
		</uni-section>
		<uni-section title="2.请选择贺卡风格" type="line">
			<view class="example-body">
				<uni-data-select v-model="styleCard" :localdata="styleArr"></uni-data-select>
			</view>
		</uni-section>
		<uni-section title="3.请选择贺卡生成的尺寸(宽x高)" type="line">
			<view class="example-body">
				<uni-data-select v-model="width_height" :localdata="widthAndheight"></uni-data-select>
			</view>
		</uni-section>
		<uni-section title="4.请上传参考图(非必填项)" type="line">
			<view class="example-body">
				<uni-file-picker ref="uploadimg" limit="1" file-mediatype="image" @select="selectImg"></uni-file-picker>
			</view>
		</uni-section>
		<button class="fww-btn-primary" type="primary" @click="submit">提交</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				styleArr: [{
						value: "中国风",
						text: "中国风"
					},
					{
						value: "卡通画",
						text: "卡通画"
					},
					{
						value: "古风",
						text: "古风"
					},
					{
						value: "未来主义",
						text: "未来主义"
					},
					{
						value: "概念艺术",
						text: "概念艺术"
					},
					{
						value: "赛博朋克",
						text: "赛博朋克"
					},
					{
						value: "水彩画",
						text: "水彩画"
					},
					{
						value: "动漫风",
						text: "动漫风"
					},
					{
						value: "二次元",
						text: "二次元"
					},
				],
				styleCard: '中国风',
				widthAndheight:[
					{value:"512x512",text:"512x512"},
					{value:"640x360",text:"640x360"},
					{value:"360x640",text:"360x640"},
					{value:"1024x1024",text:"1024x1024"},
					{value:"1280x720",text:"1280x720"},
					{value:"720x1280",text:"720x1280"},
					{value:"2048x2048",text:"2048x2048"},
					{value:"2560x1440",text:"2560x1440"},
					{value:"1440x2560",text:"1440x2560"},
				],
				width_height:'512x512',
				textCard: '',
				tempFilePaths: '',
				ywbh:'',
				image:''
			};
		},
		onLoad() {

		},
		onShow() {
			this.$http.post('/iinew/business/getSsywxx',{
				bsllywmc:'创新采集新建人工',
				ywxlxh:30010220
			}).then(res=>{
				this.ywbh=res.ywbh
			})
		},
		methods: {
			selectImg(e) {
				console.log(e)
				if (e.tempFiles[0].size<(1024*1024*10)) {
					if(e.tempFiles[0].image.width>=15&&e.tempFiles[0].image.width<=8192&&e.tempFiles[0].image.height>=15&&e.tempFiles[0].image.height<=8192){
						this.tempFilePaths = e.tempFilePaths[0]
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
			//输入描述 正则校验
			regTextFn(str){
				var regex = /[^\u4e00-\u9fa5\w]/g;
				var result = str.replace(regex, "");
				return result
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
							if(this.textCard){
								this.textCard=this.regTextFn(this.textCard)
								let width=this.imgFn(this.width_height).width
								let height=this.imgFn(this.width_height).height
								console.log(this.textCard,width,height,this.styleCard)
								this.$http.post('/business/greetingCard/createCard',{
									text:this.textCard,
									style:this.styleCard,
									width:width,
									height:height,
									ywbh:this.ywbh,
									image:base64Data
								}).then(response=>{
									console.log(response)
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
					if(this.textCard){
						this.textCard=this.regTextFn(this.textCard)
						let width=this.imgFn(this.width_height).width
						let height=this.imgFn(this.width_height).height
						console.log(this.textCard,width,height,this.styleCard)
						this.$http.post('/business/greetingCard/createCard',{
							text:this.textCard,
							style:this.styleCard,
							width:width,
							height:height,
							ywbh:this.ywbh,
							image:this.image
						}).then(response=>{
							console.log(response)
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
	.example-body {
		padding: 10px;
		padding-top: 0;
	}
</style>