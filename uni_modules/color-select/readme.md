# color-select
# # 适用于uniapp小程序（别的平台没测）
# 引用组件时页面示例代码
```
@changeColorwei获取颜色方法 返回 一个 rgb 颜色参数
initColor为初始默认参数


<view>
	<view class="" style="display: flex;align-items: center;">
		<view class="">当前颜色：</view>
		<view class="" style="width: 100rpx;height: 60rpx;border: 2rpx solid #000000;" :style="{backgroundColor:rgb}">
		</view>
	</view>
	<button @click="openColor">打开</button>
	<color-select ref="colorSelect" @changeColor="getColor" :initColor="rgb" />
</view>

//data参数
data() {
	return {
		rgb: 'rgb(255,0,0)',
	}
},

//methods方法
methods: {
	openColor(){
		this.$refs.colorSelect.open() 
	},
	getColor(color) {
		this.rgb = color
	},
}
```
