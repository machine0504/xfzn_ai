<template>
	<view class="content">
		<view class="top-c">
			<text class="top-c-text" @click="savefontsizeFn" style="margin-right: 12px;" v-if="!canvasShow">字体大小</text>
			<text class="top-c-text" @click="savecolorFn" style="margin-right: 12px;" v-if="!canvasShow">字体颜色</text>
			<text class="top-c-text" @click="savewidthFn" style="margin-right: 12px;" v-if="!canvasShow">文本宽度</text>
			<text class="top-c-text" @click="editFn" style="margin-right: 12px;" v-if="canvasShow">重新编辑</text>
			<text class="top-c-text" @click="saveFn" v-if="canvasShow">保存本地</text>
		</view>
		<canvas :style="{width: canvasWidth+'px',height: canvasHeight+'px'}" class="mycanvas" canvas-id="firstCanvas"
			id="firstCanvas" v-if="canvasShow"></canvas>
		<image :style="{width: canvasWidth+'px',height: canvasHeight+'px'}" :src="imgurl" class="mycanvas" v-else>
		</image>
		<movable-area :style="{width: canvasWidth+'px',height: canvasHeight+'px',left:(windowWidth-canvasWidth)/2}"
			class="mov-area">
			<movable-view v-if="textareaShow" @change="movFn" :x="offsetx" :y="offsety" direction="all" damping="50"
				friction="0.5" animation="ease" class="mov-view">
				<view :style="{width: width + 'px'}" class="iconwrap">
					<uni-icons @click="handleDrawText" type="checkmarkempty" size="24" color="#fff"
						v-if="zgmc"></uni-icons>
					<uni-icons v-if="zgmc" @click="deleteNr" type="closeempty" size="24" color="#fff"
						style="margin-left: 12px;"></uni-icons>
				</view>
				<textarea ref="textdec" @input="textInput" auto-height v-model="zgmc" :style="{
					width: width + 'px',
					fontSize: fontSize + 'px',
					lineHeight: fontSize + lineHeight + 'px',
					letterSpacing: letterSpacing + 'px',
					color:textColor
				}" class="mov-text"></textarea>
			</movable-view>
		</movable-area>
		<view class="wrap-content" v-if="fontSizeShow">
			<view class="wrap">
				<view class="">
					<view class="fontchange">文字大小</view>
				</view>
				<view class="" style="width: 100%;padding: 0 10px;">
					<slider @change="sliderChange" :min="16" :max="32" :value="fontSize" :step="4"
						activeColor="#4baffe" />
					<view class="change-fontsize-box">
						<text style="font-size: 16px;">最小</text>
						<text style="font-size: 20px;">偏小</text>
						<text style="font-size: 24px;">标准</text>
						<text style="font-size: 28px;">偏大</text>
						<text style="font-size: 32px;">最大</text>
					</view>
				</view>
				<view class="" style="padding: 20px 10px;width: 100%;display: flex;justify-content: center;">
					<button type="primary" @click="fontSubmit" style="background-color: #4baffe;width: 60%;">确定</button>
				</view>
			</view>
		</view>
		<view class="wrap-content" v-if="widthShow">
			<view class="wrap">
				<view class="">
					<view class="fontchange">输入框宽度</view>
				</view>
				<view class="" style="width: 100%;padding: 0 10px;">
					<slider @change="sliderChangeWidth" :min="100" :max="300" :value="width" :step="50"
						activeColor="#4baffe" />
					<view class="change-fontsize-box">
						<text style="font-size: 16px;">最小</text>
						<text style="font-size: 20px;">偏小</text>
						<text style="font-size: 24px;">标准</text>
						<text style="font-size: 28px;">偏大</text>
						<text style="font-size: 32px;">最大</text>
					</view>
				</view>
				<view class="" style="padding: 20px 10px;width: 100%;display: flex;justify-content: center;">
					<button type="primary" @click="widthSubmit" style="background-color: #4baffe;width: 60%;">确定</button>
				</view>
			</view>
		</view>
		<picker-color :isShow="showPickerColor" :bottom="0" @callback='getPickerColor' />
	</view>
</template>

<script>
	import pickerColor from "@/components/helang-pickerColor/helang-pickerColor.vue"
	export default {
		data() {
			return {
				imgurl: '',
				zgmc: '',
				canvasWidth: 360,
				canvasHeight: 640,
				old:{
					offsetx:112,
					offsety:362
				},
				offsetx: 120,
				offsety: 250,
				ctx: null,
				//
				width: 150,
				fontSize: 24,
				lineHeight: 0,
				letterSpacing: 0,
				imgpath: '',
				//
				textColor: "#ffffff",
				showPickerColor: false,
				bottomPickerColor: 0,
				//
				fontSizeShow: false,
				textareaShow: true,
				widthShow:false,
				textareaHeight: 0,
				canvasShow: false
			}
		},
		components: {
			"picker-color": pickerColor,
		},
		onShow() {
			uni.getSystemInfo({
				success: (res) => {
					console.log(res)
					let width = res.windowWidth
					
					let height = res.windowHeight
					
					let that = this
					uni.getImageInfo({
						src: that.imgurl,
						success: (res) => {
							console.log(res)
							that.imgpath = res.path
							that.canvasWidth = res.width
							that.canvasHeight = res.height
							that.old.offsetx = (that.canvasWidth - that.width) / 2
							that.old.offsety = that.canvasHeight / 2
							that.offsetx=that.old.offsetx
							that.offsety=that.old.offsety
							console.log(126,that.offsetx,that.offsety)
						}
					})
				}
			})
		},
		onLoad(option) {
			this.imgurl = option.imgurl
			this.zgmc = option.zgmc
		},
		onReady() {
			uni.createSelectorQuery().selectAll('.mov-text').boundingClientRect(data => {
				this.textareaHeight = data[0].height
			}).exec()
		},
		created() {
			this.$nextTick(()=>{
				this.offsetx=this.old.offsetx
				this.offsety=this.old.offsety
				console.log(125,this.offsetx,this.offsety)
			})
		},
		methods: {
			textInput(e) {
				console.log(e)
				// this.$nextTick()
				// var input = this.$refs.textdec; // 获取输入框元素
				// console.log('输入框的高度', input.offsetHeight); // 打印输入框的高度
				uni.createSelectorQuery().selectAll('.mov-text').boundingClientRect(data => {
					this.textareaHeight = data[0].height
				}).exec()
			},
			editFn() {
				uni.showModal({
					title: '温馨提示',
					content: '确定重新编辑',
					success: (res) => {
						if (res.confirm) {
							this.canvasShow = false
							// this.ctx = uni.createCanvasContext("firstCanvas") // 使用画布创建上下文 图片
							// this.ctx.drawImage(this.imgpath, 0, 0, this.canvasWidth,this.canvasHeight) // 设置图片坐标及大小，括号里面的分别是（图片路径，x坐标，y坐标，width，height）
							// this.ctx.setFillStyle(this.textColor) //文字颜色：默认白色
							// this.ctx.setTextAlign('center')//文本水平居中
							// this.ctx.fillText('', this.offsetx+this.width/2, this.offsety+this.textareaHeight+16)
							// this.ctx.save(); //保存
							// this.ctx.draw()
							//展示输入框
							this.textareaShow = true
						}
					}
				})
			},
			savecolorFn() {
				this.showPickerColor = true
				this.fontSizeShow = false
				this.widthShow=false
				console.log(this.showPickerColor)
			},
			savewidthFn(){
				this.showPickerColor = false
				this.fontSizeShow = false
				this.widthShow=true
			},
			savefontsizeFn() {
				this.fontSizeShow = true
				this.showPickerColor = false
				this.widthShow=false
			},
			sliderChange(e) {
				console.log(e)
				this.fontSize = e.detail.value
				this.$forceUpdate()
			},
			sliderChangeWidth(e){
				console.log(e)
				this.width = e.detail.value
			},
			fontSubmit() {
				this.fontSizeShow = false
			},
			widthSubmit(){
				this.widthShow = false
				let that=this
					uni.getImageInfo({
						src: that.imgurl,
						success: (res) => {
							that.$nextTick(()=>{
								that.canvasWidth = res.width
								that.old.offsetx = (that.canvasWidth - that.width) / 2
								that.offsetx=that.old.offsetx
								that.$forceUpdate()
								console.log(127,that.offsetx,that.offsety)
							})
						}
					})
			},
			getPickerColor(color) {
				/* 隐藏弹窗 */
				this.showPickerColor = false;
				/* 判断颜色值是否有效 */
				if (color) {
					this.textColor = color;
					console.log('选择的颜色值是：' + color);
				}
			},
			deleteNr() {
				this.zgmc = ''
			},
			handleDrawText() {
				this.canvasShow = true
				this.textareaShow = false
				// // 微信使用 canvas 2d
				// this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height)
				// 多个连续空格只保留一个
				let tempText = this.zgmc.replace(/(^\s*)|(\s*$)/g, ' ').replace(/ +/g, ' ')
				tempText=tempText.replace(/\s/g, "")
				console.log(tempText)
				let {
					letterSpacing
				} = this
				let textLen = tempText.length
				this.ctx = uni.createCanvasContext("firstCanvas") // 使用画布创建上下文 图片
				// this.ctx.textAlign='left'
				// this.ctx.textBaseline='middle'
				this.ctx.font = `500 ${this.fontSize}px 黑体`
				console.log(`500 ${this.fontSize}px 黑体`)
				this.ctx.drawImage(this.imgpath, 0, 0, this.canvasWidth, this.canvasHeight)
				// 如果绘制的文本总宽度并没有超过最大宽度，那么直接绘制
				console.log(this.ctx.measureText(tempText))
				if (this.ctx.measureText(tempText).width + textLen * letterSpacing < this.width) {
					this.ctx.setFillStyle(this.textColor) //文字颜色：默认白色
					// var gradient=this.ctx.createLinearGradient(0,0,this.canvasWidth,0);
					// gradient.addColorStop("0","magenta");
					// gradient.addColorStop("0.5","blue");
					// gradient.addColorStop("1.0","red");
					// this.ctx.fillStyle=gradient;
					// this.ctx.setTextAlign('center') //文本水平居中
					this.ctx.fillText(tempText, this.offsetx + (this.width-this.ctx.measureText(tempText).width)/2, this.offsety + this.textareaHeight + 24)
					this.ctx.save(); //保存
					this.ctx.draw()
				} else {
					let strArray = []
					let tempStr = ''
					for (let i = 0; i < textLen; i++) {
						let currStr = tempText[i]
						// 判断当前字符是否是换行符，如果是，那么新增下一行
						let isWrap = !/\r?\n/.test(currStr)
						console.log('isWrap',isWrap,this.ctx.measureText(tempStr + currStr).width)
						if (isWrap && (this.ctx.measureText(tempStr + currStr).width + (tempStr.length + 1) *letterSpacing) < this.width) {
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
						this.handleDrawOneLineText(str, (index + 1) * (this.fontSize + this.lineHeight))
					})
					// 微信不使用 canvas 2d
					this.ctx.save(); //保存
					this.ctx.draw()
				}
			},
			handleDrawOneLineText(str, y) {
				console.log(152,str)
				str=str.replace(/\s/g, "")
				let tempStr = ''
				for (let i = 0, len = str.length; i < len; i++) {
					// 逐字绘制，每行的y不变，单个字符的x是前面绘制文本的宽度加上每个字符的间距和
					this.ctx.setFillStyle(this.textColor) //文字颜色：默认白色
					// var gradient=this.ctx.createLinearGradient(0,0,this.canvasWidth,0);
					// gradient.addColorStop("0","magenta");
					// gradient.addColorStop("0.5","blue");
					// gradient.addColorStop("1.0","red");
					// this.ctx.fillStyle=gradient;
					// this.ctx.setTextAlign('center') //文本水平居中
					console.log(str[i], this.offsetx + i * this.letterSpacing + (this.ctx.measureText(tempStr).width) + (this.width / 2), y + this.offsety + this.textareaHeight + 24)
					this.ctx.fillText(str[i], this.offsetx + i * this.letterSpacing + (this.ctx.measureText(tempStr).width), y + this.offsety  + 24)
					// this.ctx.setFillStyle('#fff') //文字颜色：默认黑色
					tempStr += str[i]
				}
			},
			movFn(e) {
				this.offsetx = e.detail.x
				this.offsety = e.detail.y
			},
			saveFn() {
				try {
					uni.canvasToTempFilePath({
						destWidth: this.canvasWidth,
						destHeight: this.canvasHeight,
						canvasId: 'firstCanvas',
						success: (res1) => {
							console.log(res1)
							uni.getFileSystemManager().readFile({
								filePath: res1.tempFilePath,
								encoding: 'base64',
								success: res2 => {
									const tempFilePath = `${uni.env.USER_DATA_PATH}/hk.jpg`;
									uni.getFileSystemManager().writeFile({
										filePath: tempFilePath,
										data: res2.data,
										encoding: 'base64',
										success: res3 => {
											uni.saveImageToPhotosAlbum({
												filePath: tempFilePath,
												success: (res4) => {
													uni.showModal({
														title:'温馨提示',
														content:'保存成功,请在相册查看',
														showCancel:false,
														success: (response) => {
															if(response.confirm){
																uni.switchTab({
																	url:'/pages/index/index'
																})
															}
														}
													})
												},
												fail: (err) => {
													uni.showToast({
														title: '保存失败',
														icon: 'none'
													})
												}
											})
										}
									})
								}
							})
							// uni.downloadFile({
							// 	url:res1.tempFilePath,
							// 	success: (res2) => {
							// 		console.log(res2)
							// 		uni.saveImageToPhotosAlbum({
							// 			filePath:res2.tempFilePath,
							// 			success: (res3) => {
							// 				uni.showToast({
							// 					title:'保存成功',
							// 					duration:1500
							// 				})
							// 				uni.navigateBack()
							// 			},
							// 			fail: (err3) => {
							// 				uni.showToast({
							// 					title:'保存失败',
							// 					icon:'error',
							// 					duration:1500
							// 				})
							// 			}
							// 		})
							// 	},
							// 	fail: (err2) => {
							// 		uni.showToast({
							// 			title:err2
							// 		})
							// 	}
							// })
						},
						fail: (err1) => {
							uni.showToast({
								title: err1
							})
						}
					})
				} catch (err) {
					uni.showToast({
						title: err
					})
				}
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

		.wrap-content {
			position: fixed;
			bottom: 0;
			left: 0;
			z-index: 999;
			width: 100%;
			background-color: #fff;

			.wrap {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 100%;
				padding: 5px;
				box-sizing: border-box;

				.fontchange {
					font-size: 18px;
					margin: 20px 0;
				}

				.change-fontsize-box {
					margin: 10px 18px;
					display: flex;
					justify-content: space-between;
					align-items: flex-end;
				}
			}
		}

		.top-c {
			// width: 100%;
			padding: 8px 16px;
			height: auto;
			display: flex;
			justify-content: flex-end;
			flex-direction: row;

			.top-c-text {
				font-size: 12px;
				color: #fff;
				width: 64px;
				height: 32px;
				line-height: 32px;
				text-align: center;
				display: block;
				background-color: #4baffe;
				border-radius: 16px;
			}
		}

		.mycanvas {
			position: relative;
		}

		.mov-area {
			position: absolute;
			top: 48px;
			z-index: 99;

			.mov-view {
				width: 150px;
				height: 150px;
				.iconwrap{
					display: flex;
					justify-content: center;
				}
				.mov-text {
					font-weight: 500;
					border: 1px dashed #fff;
					text-align: center;
					box-sizing: border-box;
					// word-break: break-all;
				}
			}
		}

		.btn {
			position: fixed;
			bottom: 36px;
			width: 100%;

			.wrap {
				display: flex;
				justify-content: space-around;
				width: 100%;

				.save-btn {
					width: 150px;
					text-align: center;
					line-height: 44px;
					height: 44px;
					border-radius: 22px;
					background-color: #4baffe;
					color: #fff;
					font-weight: 400;
				}

				.share-btn {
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