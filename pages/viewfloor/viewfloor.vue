<template>
	<view class="bui-vr-preview" style="background-color: aliceblue;">
		<canvas type="webgl" :id="id" :canvas-id="id" :style="{width: width, height:height}" :disable-scroll="true"
			@touchmove.prevent.stop="touchmove" @touchstart.prevent.stop="touchstart" @touchend.prevent.stop="touchend"
			@error="canvasIdErrorCallback"></canvas>
	</view>
</template>
<script>
	// fbudlr  
	import ImageAr from "../../common/ImageAr.js";
	let images = [
		'https://cdn.huodao.hk/upload_img/20220620/c34262935511d61b2e9f456b689f5c1c.jpg',  // 后
		'https://cdn.huodao.hk/upload_img/20220620/722d2bf88f6087800ddf116511b51e73.jpg',  // 前
		'https://cdn.huodao.hk/upload_img/20220620/273081d1896fc66866842543090916d3.jpg', // 上
		'https://cdn.huodao.hk/upload_img/20220620/8747f61fd2215aa748dd2afb6dce3822.jpg',  // 下
		'https://cdn.huodao.hk/upload_img/20220620/3e532822bd445485d27677ca55a79b10.jpg',  // 左
		'https://cdn.huodao.hk/upload_img/20220620/cebf6fbcafdf4f5c945e0881418e34ec.jpg',  // 右
	]
	export default {
		props: {
			/* canvas id, 同一页面多次引用,不可重名 */
			id: {
				type: String,
				default: "canvas_" + Math.round(Math.random() * 9999)
			},
			height: {
				type: String,
				default: "50vh"
			},
			/**
			 * 宽度 默认 100%
			 */
			width: {
				type: String,
				default: "100vw"
			}
		},
		data() {
			return {
				imagebox: null,
				inited: false,
			};
		},
		onLoad() {
			this.$nextTick(() => {
				this.init()
			})
		},

		methods: {

			init() {
				let selector = uni.createSelectorQuery().select(`#${this.id}`);
				selector.node().exec((res) => {
					const canvas = res[0].node
					this.imagebox = new ImageAr(canvas, images, {
						textureComplete: () => {
							this.inited = true;
						}
					});
				})
			},
			canvasIdErrorCallback: function(e) {
				console.error("canvas 操作异常", e.detail.errMsg, e)
			},
			touchmove(e) {
				if (!this.inited) return;
				this.imagebox.touchmove(e)
			},
			touchstart(e) {
				this.imagebox.touchstart(e)
			},
			touchend(e) {
				if (!this.inited) return;
				this.imagebox.touchend(e)
			},
		}
	}
</script>

<style lang="scss" scoped>

</style>