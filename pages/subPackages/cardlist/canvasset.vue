<template>
	<view class="content">
		<view class="top-c">
			<text class="top-c-text" @click="handleDrawText">保存</text>
		</view>
		<canvas :style="{width: canvasWidth+'px',height: canvasHeight+'px'}" class="mycanvas" canvas-id="firstCanvas" id="firstCanvas"></canvas>
		<movable-area :style="{width: canvasWidth+'px',height: canvasHeight+'px',left:(windowWidth-canvasWidth)/2}" class="mov-area">
			<movable-view @change="movFn"  direction="all" damping="50" friction="0.5" scale="1.5" animation="ease" class="mov-view">
				<uni-icons type="checkmarkempty" size="12" color="#fff"></uni-icons>
				<uni-icons type="closeempty" size="12" color="#fff"></uni-icons>
				<textarea auto-height v-model="zgmc" :style="{
					width: width + 'px',
					fontSize: fontSize + 'px',
					lineHeight: fontSize + lineHeight + 'px',
					letterSpacing: letterSpacing + 'px'
				}" class="mov-text"></textarea>
			</movable-view>
		</movable-area>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgurl: '',
				zgmc:'',
				canvasWidth:360,
				canvasHeight:640,
				windowWidth:0,
				offsetx:0,
				offsety:0,
				ctx:null,
				//
				width: 100,
				fontSize: 14,
				lineHeight: 0,
				letterSpacing: 0,
			}
		},
		onShow() {
			uni.getSystemInfo({
				success: (res)=> {
					let width=res.windowWidth
					this.windowWidth=width
					let height=res.windowHeight
					let that =this
					uni.getImageInfo({
						src:that.imgurl,
						success: (res) => {
							console.log(res)
							that.canvasWidth=res.width
							that.canvasHeight=res.height
							that.ctx = uni.createCanvasContext("firstCanvas") // 使用画布创建上下文 图片
							that.ctx.drawImage(res.path, 0, 0, res.width,res.height) // 设置图片坐标及大小，括号里面的分别是（图片路径，x坐标，y坐标，width，height）
							// ctx.setFontSize(12) //设置字体大小，默认10
							// ctx.setFillStyle('#fff') //文字颜色：默认黑色
							// ctx.setTextAlign('center')//文本水平居中
							// ctx.fillText(that.zgmc, 68, 170); //文字内容、x坐标，y坐标
							that.ctx.save(); //保存
							that.ctx.draw() //绘制
							uni.canvasToTempFilePath({
								destWidth:300,
								destHeight:423,
								canvasId:'firstCanvas',
								success: (res1) => {
									console.log(res1)
								},
								fail: (err1) => {
									console.log(err1)
								}
							})
						}
					})
				}
			})
		},
		onLoad(option) {
			this.imgurl = option.imgurl
			this.zgmc= option.zgmc
		},
		methods:{
			handleDrawText() {
				// // 微信使用 canvas 2d
				// this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height)
				
				// 多个连续空格只保留一个
				let tempText = this.zgmc.replace(/(^\s*)|(\s*$)/g, ' ').replace(/ +/g, ' ')
				console.log(tempText)
				let { fontSize, letterSpacing  } = this
				let textLen = tempText.length
				this.ctx.font = `${fontSize}px YaHei`
				
				// 如果绘制的文本总宽度并没有超过最大宽度，那么直接绘制
				console.log(this.ctx.measureText(tempText))
				if (this.ctx.measureText(tempText).width +textLen * letterSpacing < this.width) {
					this.ctx.setFillStyle('#fff') //文字颜色：默认黑色
					this.ctx.fillText(tempText, this.offsetx, this.offsety)
					this.ctx.save(); //保存
					this.ctx.draw()
				} else {
					let strArray = []
					let tempStr = ''
					for (let i = 0; i < textLen; i++) {
						let currStr = tempText[i]
						// 判断当前字符是否是换行符，如果是，那么新增下一行
						let isWrap = !/\r?\n/.test(currStr)
						if (
							isWrap &&
							(
								this.ctx.measureText(tempStr + currStr).width +
								(tempStr.length + 1) * letterSpacing
							) < this.width
						) {
							// 如果不是换行符且当前绘制的文本宽度加字距小于最大宽度，直接当前行字符串直接拼接
							tempStr += currStr
						} else {
							// 否则就是当前行的宽度已经达到极限，进行换行
							strArray.push(tempStr)
							if (isWrap) {
								// 如果不是换行符，直接新的一行开头就是这个字符
								tempStr = currStr
							} else {
								// 否则，新的一行开头将换行符替换为空字符串
								tempStr = ''
							}
						}
					}
					// 如果还有剩余结尾的字符串，直接就算作一行
					if (tempStr != '') {
						strArray.push(tempStr)
						tempStr = ''
					}
					strArray.forEach((str, index) => {
						// 逐行绘制，绘制的 y 坐标当前行行数加上字体大小加上行高近似的模拟
						this.handleDrawOneLineText(str, (index + 1) * (fontSize + this.lineHeight))
					})
					// 微信不使用 canvas 2d
					this.ctx.save(); //保存
					this.ctx.draw()
				}
			},
				handleDrawOneLineText(str, y) {
					let tempStr = ''
					for (let i = 0, len = str.length; i < len; i++) {
						// 逐字绘制，每行的y不变，单个字符的x是前面绘制文本的宽度加上每个字符的间距和
						this.ctx.fillText(str[i],this.offsetx+i * this.letterSpacing + (this.ctx.measureText(tempStr).width),y+this.offsety)
						this.ctx.setFillStyle('#fff') //文字颜色：默认黑色
						tempStr += str[i]
					}
				},
			movFn(e){
				console.log(e)
				this.offsetx=e.detail.x
				this.offsety=e.detail.y
			},
			saveFn(){
				let that =this
				uni.getImageInfo({
					src:that.imgurl,
					success: (res) => {
						console.log(res)
						that.canvasWidth=res.width
						that.canvasHeight=res.height
						that.ctx.drawImage(res.path, 0, 0, res.width,res.height) // 设置图片坐标及大小，括号里面的分别是（图片路径，x坐标，y坐标，width，height）
						that.ctx.font="30px Verdana";
						var gradient=that.ctx.createLinearGradient(0,0,that.canvasWidth,0);
						gradient.addColorStop("0","magenta");
						gradient.addColorStop("0.5","blue");
						gradient.addColorStop("1.0","red");
						that.ctx.fillStyle=gradient;
						
						// 设置文本样式
						// that.ctx.font = '16px Arial'; // 设置字体大小为16像素
						// that.ctx.textAlign = 'left'; // 左对齐
						// that.ctx.textBaseline = 'top'; // 基线与文本顶部对齐
						
						// that.ctx.setFontSize(16) //设置字体大小，默认10
						// that.ctx.setFillStyle('#fff') //文字颜色：默认黑色
						// that.ctx.setTextAlign('center')//文本水平居中
		
						that.ctx.fillText(that.zgmc, that.offsetx, that.offsety); //文字内容、x坐标，y坐标
						that.ctx.save(); //保存
						that.ctx.draw() //绘制
						uni.canvasToTempFilePath({
							destWidth:300,
							destHeight:423,
							canvasId:'firstCanvas',
							success: (res1) => {
								console.log(res1)
							},
							fail: (err1) => {
								console.log(err1)
							}
						})
					}
				})
			},
			shareFn(){
				uni.downloadFile({
					url:this.imgurl,
					success: (res) => {
						console.log(res)
						wx.showShareImageMenu({
							path:res.tempFilePath,
							success: (res1) => {
								uni.showToast({
									title:'分享成功',
									duration:1500
								})
								uni.navigateBack()
							},
							fail: (err1) => {
								uni.showToast({
									title:'分享失败',
									icon:'error',
									duration:1500
								})
							}
						})
					},
					fail: (err) => {
						uni.showToast({
							title:'下载失败',
							icon:'error',
							duration:1500
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		width: 100vw;
		height: 100vh;
		background-color: #000;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		flex-direction: column;
		.top-c{
			// width: 100%;
			padding: 8px 16px;
			height: auto;
			display: flex;
			justify-content: flex-end;
			.top-c-text{
				font-size: 14px;
				color: #fff;
				width: 44px;
				height: 32px;
				line-height: 32px;
				text-align: center;
				display: block;
				background-color: #4baffe;
				border-radius: 16px;
			}
		}
		.mycanvas{
			position: relative;
		}
		.mov-area{
			position: absolute;top: 48px;z-index: 99;
			.mov-view{
				width: 100px;
				height: 100px;
				.mov-text{
					color: #fff;
					font-weight: 400;
					border: 1px dashed #fff;
					word-break: break-all;
				}
			}
		}
		.btn{
			position: fixed;
			bottom: 36px;
			width: 100%;
			.wrap{
				display: flex;
				justify-content: space-around;
				width: 100%;
				.save-btn{
					width: 150px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4baffe;
					color: #fff;
					font-weight: 400;
				}
				.share-btn{
					width: 150px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4cd964;
					color: #fff;
					font-weight: 400;
				}
			}
		}
	}
</style>