<template>
	<!-- 时间选择器弹窗 -->
	<uni-popup ref="timePopup" type="bottom" :safe-area="false">
		<view class="custom-picker">
			<view class="custom-picker__header">
				<view class="cancel" style="color: #dd524d;" @tap="onCancel">取消</view>
				<view class="title">{{ title }}</view>
				<view class="confirm" style="color:  #4baffe;" @tap="onOk">确定</view>
			</view>
			<picker-view
				class="picker-view"
				:value="pickerValue"
				@change="bindChange"
				@pickstart="pickstart"
				@pickend="pickend"
			>
				<picker-view-column>
					<view class="picker-view__item" v-for="(item, index) in rangeList[0]" :key="index">{{ item }}</view>
				</picker-view-column>
				<view class="picker-view__fg" style="color: #999;min-width: 10px;font-weight: 600;">:</view>
				<picker-view-column>
					<template v-if="pickerValue[0]==24">
						<view class="picker-view__item" v-for="(item, index) in ['00']" :key="index">{{ item }}</view>
					</template>
					<template v-else>
						<view class="picker-view__item" v-for="(item, index) in rangeList[1]" :key="index">{{ item }}</view>
					</template>
				</picker-view-column>
				<view class="picker-view__fg">至</view>
				<picker-view-column>
					<view class="picker-view__item" v-for="(item, index) in rangeList[2]" :key="index">{{ item }}</view>
				</picker-view-column>
				<view class="picker-view__fg" style="color: #999;min-width: 10px;font-weight: 600;">:</view>
				<picker-view-column>
					<template v-if="pickerValue[2]==24">
						<view class="picker-view__item" v-for="(item, index) in ['00']" :key="index">{{ item }}</view>
					</template>
					<template v-else>
						<view class="picker-view__item" v-for="(item, index) in rangeList[3]" :key="index">{{ item }}</view>
					</template>
				</picker-view-column>
			</picker-view>
		</view>
	</uni-popup>
</template>

<script>
export default {
	name: 'timePopup',
	props: {
		// 当前选中的值
		value: {
			type: Array,
			default: () => ['00', '00', '24', '00']
		},
		// 标题
		title: {
			type: String,
			default: '选择时间段'
		},
	},
	data() {
		return {
			pickerValue: [0, 0, 0, 0],
			isScoll: false, // 是否正在滚动
			rangeList: [[], [], [], []],
			timeCallbackObj:null,
		};
	},
	created() {
		for (let i = 0; i <= 24; i++) {
			this.rangeList[0].push(i >= 10 ? String(i) : `0${i}`);
			this.rangeList[2].push(i >= 10 ? String(i) : `0${i}`);
		}
		for (let i = 0; i < 60; i++) {
			this.rangeList[1].push(i >= 10 ? String(i) : `0${i}`);
			this.rangeList[3].push(i >= 10 ? String(i) : `0${i}`);
		}
	},
	methods: {
		/**
		 * 开启弹窗
		 */
		open(configData={}) {
			// 判断是否传入props -> value
			if (Array.isArray(this.value) && this.value.length) {
				this.pickerValue = this.value.map((item, index) => this.rangeList[index].findIndex((child) => child == this.value[index]));
			} else {
				this.pickerValue = [0, 0, 24, 0];
			}
			this.timeCallbackObj = configData.timeCallbackObj?configData.timeCallbackObj:this.timeCallbackObj;
			this.$refs.timePopup.open();
			this.$emit('popShow',{show:true});
		},
		/**
		 * 关闭弹窗
		 */
		close() {
			this.$refs.timePopup.close();
			// 重置选中数据
			this.pickerValue = [0, 0, 24, 0];
		},
		/**
		 * 点击确定
		 */
		onOk() {
			if (!this.isScoll) {
				let data = this.value || ['00', '00', '00', '00'];
				if (this.pickerValue && this.pickerValue.length) {
					data = this.pickerValue.map((item, index) => String(this.rangeList[index][item]));
				}
				this.$emit('timeChange', data,this.timeCallbackObj);
				this.close();
				this.$emit('popShow',{show:false});
			}
		},
		/**
		 * 点击取消
		 */
		onCancel() {
			this.close();
		},
		/**
		 * 滚动开始
		 */
		pickstart(e) {
			this.isScoll = true;
		},
		/**
		 * 滚动结束
		 */
		pickend(e) {
			this.isScoll = false;
		},
		/**
		 * 选择器改变
		 * @param {Object} e
		 */
		bindChange(e) {
			let nVal = e.detail.value;
			//判断
			if(nVal[0]!=this.pickerValue[0]||nVal[1]!=this.pickerValue[1]){
				//开始时间动了
				if(nVal[0]>=nVal[2]){
					nVal[2] = nVal[0];
					if(nVal[1] >= nVal[3]){
						nVal[3] = nVal[1];
					}
				}
			}else if(nVal[2]!=this.pickerValue[2]||nVal[3]!=this.pickerValue[3]){
				//结束时间动了
				if(nVal[2]<=nVal[0]){
					nVal[0] = nVal[2];
					if(nVal[1] >= nVal[3]){
						nVal[1] = nVal[3];
					}
				}
			}
			if(nVal[0]==24){
				nVal=[24,0,24,0]
			}
			if(nVal[2]==0&&nVal[3]==0){
				nVal=[0,0,0,0]
			}
			this.pickerValue = nVal;
		}
	}
};
</script>

<style lang="scss" scoped>
.custom-picker {
	width: 100%;
	height: 620rpx;
	background-color: #fff;
	padding-bottom: 0;
	padding-bottom: constant(safe-area-inset-bottom);
	padding-bottom: env(safe-area-inset-bottom);

	&__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 16px;
		box-sizing: border-box;
		border-bottom: 1px solid #eee;
		.title {
			font-size: 32rpx;
			color: #333;
		}
	}
}

.picker-view {
	width: 100%;
	height: 100%;
	margin-top: 20rpx;

	&__item {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	/deep/ &__indicator {
		height: 100rpx;
		color: #2bb781;
	}

	&__fg {
		display: flex;
		justify-content: center;
		align-items: center;
		min-width: 50px;
	}
}
</style>
