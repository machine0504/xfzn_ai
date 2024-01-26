<template>
	<view class="fww-select-com" :class="{ 'uni-easyinput-error': msg }">
		<view class="fww-select-com_content">
			<!-- label -->
			<template v-if="label">
				<view class="fww-select-com-label">
					<text class="fww-select-com-label-text">{{label}}</text>
				</view>
			</template>
			<!-- picker -->
			<template v-if="mode==='selector'">
				<picker style="flex: 1; overflow: hidden;" :disabled="disabled" @change="bindPickerChange" :value="index" :range="items" :range-key="itemsText">
					<view class="fww-select-com_content-select">
						<view v-if="!index&&index!==0" class="fww-select-com_content-select-placeholder">{{placeholder?placeholder:'请选择'+label}}</view>
						<view v-else class="fww-select-com_content-select-input">{{items[index][itemsText]}}</view>
						<template v-if="suffix">
							<text class="fww-select-com_content-select-suffix" :style="{'color':hintColor}">{{suffix}}</text>
						</template>
						<template v-else>
							<uni-icons style="margin-top: 4px;margin-right: -2px;" type="forward" color="#c0c4cc" size="24"></uni-icons>
						</template>
					</view>
				</picker>
			</template>
			<template v-if="mode==='time'">
				<picker style="flex: 1; overflow: hidden;" :disabled="disabled"  mode="time" :value="time" :start="start" :end="end" @change="bindTimeChange">
					<view class="fww-select-com_content-select">
						<view v-if="!time" class="fww-select-com_content-select-placeholder">{{placeholder?placeholder:'请选择'+label}}</view>
						<view v-else class="fww-select-com_content-select-input">{{time}}</view>
						<template v-if="suffix">
							<text class="fww-select-com_content-select-suffix" :style="{'color':hintColor}">{{suffix}}</text>
						</template>
						<template v-else>
							<uni-icons style="margin-top: 4px;margin-right: -2px;" type="forward" color="#c0c4cc" size="24"></uni-icons>
						</template>
					</view>
				</picker>
			</template>
			<template v-if="mode==='date'">
				<picker style="flex: 1; overflow: hidden;" :disabled="disabled"  mode="date" :value="date" :start="start" :end="end" @change="bindDateChange">
					<view class="fww-select-com_content-select">
						<view v-if="!date" class="fww-select-com_content-select-placeholder">{{placeholder?placeholder:'请选择'+label}}</view>
						<view v-else class="fww-select-com_content-select-input">{{date}}</view>
						<template v-if="suffix">
							<text class="fww-select-com_content-select-suffix" :style="{'color':hintColor}">{{suffix}}</text>
						</template>
						<template v-else>
							<uni-icons style="margin-top: 4px;margin-right: -2px;" type="forward" color="#c0c4cc" size="24"></uni-icons>
						</template>
					</view>
				</picker>
			</template>
			<template v-if="mode==='region'">
				<picker style="flex: 1; overflow: hidden;" :disabled="disabled"  mode="region" :value="region" @change="bindRegionChange">
					<view class="fww-select-com_content-select">
						<view v-if="!region||region.length==0" class="fww-select-com_content-select-placeholder">{{placeholder?placeholder:'请选择'+label}}</view>
						<view v-else class="fww-select-com_content-select-input">{{region.join(',')}}</view>
						<template v-if="suffix">
							<text class="fww-select-com_content-select-suffix" :style="{'color':hintColor}">{{suffix}}</text>
						</template>
						<template v-else>
							<uni-icons style="margin-top: 4px;margin-right: -2px;" type="forward" color="#c0c4cc" size="24"></uni-icons>
						</template>
					</view>
				</picker>
			</template>
			<template v-if="mode==='multiSelector'">
				<picker style="flex: 1; overflow: hidden;" :disabled="disabled"  mode="multiSelector" :value="multiSelector" :range="items" :range-key="itemsText" @columnchange="bindMultiSelectorColumnchange" @change="bindMultiSelectorChange">
					<view class="fww-select-com_content-select">
						<view v-if="!multiSelector" class="fww-select-com_content-select-placeholder">{{placeholder?placeholder:'请选择'+label}}</view>
						<view v-else class="fww-select-com_content-select-input">{{multiSelector.join(',')}}</view>
						<template v-if="suffix">
							<text class="fww-select-com_content-select-suffix" :style="{'color':hintColor}">{{suffix}}</text>
						</template>
						<template v-else>
							<uni-icons style="margin-top: 4px;margin-right: -2px;" type="forward" color="#c0c4cc" size="24"></uni-icons>
						</template>
					</view>
				</picker>
			</template>
		</view>
		<view class="fww-select-com_hint" v-if="hint">
			<text :style="{'color':hintColor}">{{hint}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		name: "fww-select",
		model: {
			prop: "modelValue",
			event: "update:modelValue",
		},
		options: {
			virtualHost: true,
		},
		inject: {
			form: {
				from: "uniForm",
				default: null,
			},
			formItem: {
				from: "uniFormItem",
				default: null,
			},
		},
		props: {
			items: {
				type: Array,
				default () {
					return []
				}
			},
			itemsValue: {
				type: String,
				default: 'value'
			},
			itemsText: {
				type: String,
				default: 'text'
			},
			value: {
				type: [String, Number,Array],
				default: ''
			},
			label: {
				type: String,
				default: ''
			},
			placeholder: {
				type: String,
				default: ''
			},
			emptyTips: {
				type: String,
				default: '无选项'
			},
			defItem: {
				type: Number,
				default: 0
			},
      disabled: {
				type: Boolean,
				default: false
			},
			hintColor: {
				type: String,
				default: "#f0ad4e",
			},
			hint: {
				type: String,
				default: "",
			},
			suffix: {
				type: String,
				default: "",
			},
			errorMessage: {
				type: [String, Boolean],
				default: "",
			},
			mode: {
				type: String,
				default: "selector",
			},
			start: {
				type: String,
				default: "selector",
			},
			end: {
				type: String,
				default: "",
			},
		},
		data() {
			return {
				index:null,
				localMsg:'',
				val:null,
				time:'',
				date:'',
				region:'',
				multiSelector:''
			};
		},
		created() {
			this.init();
			if (this.form && this.formItem) {
				this.$watch("formItem.errMsg", (newVal) => {
					this.localMsg = newVal;
				});
			}
		},
		computed: {
			msg() {
				return this.localMsg || this.errorMessage;
			},
		},
		watch: {
			value(newVal) {
				this.val = newVal;
				this.dealValFn();
			},
			modelValue(newVal) {
				this.val = newVal;
				this.dealValFn();
			},
		},
		methods: {
			init() {
				if (this.value || this.value === 0) {
					this.val = this.value;
				} else if (this.modelValue || this.modelValue === 0) {
					this.val = this.modelValue;
				} else {
					this.val = null;
				}
				this.dealValFn();
			},
			bindPickerChange(e){
				this.index = e.detail.value;
				this.$emit("input", this.items[this.index][this.itemsValue]);
				this.$emit("modelValue", this.items[this.index][this.itemsValue]);
				this.$emit("change", this.items[this.index][this.itemsValue]);
				this.$emit("changeItem", this.items[this.index]);
			},
			bindTimeChange(e){
				this.time = e.detail.value;
				this.$emit("input", this.time);
				this.$emit("modelValue", this.time);
				this.$emit("change", this.time);
			},
			bindDateChange(e){
				this.date = e.detail.value;
				this.$emit("input", this.date);
				this.$emit("modelValue", this.date);
				this.$emit("change", this.date);
			},
			bindRegionChange(e){
				this.region = e.detail.value;
				this.$emit("input", this.region);
				this.$emit("modelValue", this.region);
				this.$emit("change", this.region);
			},
			bindMultiSelectorChange(e){
				console.log(e.detail.value)
				this.multiSelector = e.detail.value;
				this.$emit("input", this.multiSelector);
				this.$emit("modelValue", this.multiSelector);
				this.$emit("change", this.multiSelector);
			},
			bindMultiSelectorColumnchange(e){
				console.log(e.detail)
			},
			//根据值返回index
			dealValFn(){
				switch (this.mode){
					case 'selector':
						this.index = ((this.items.length>0)&&(this.val || this.val === 0))?(this.items.findIndex(item=>{return item[this.itemsValue]=== this.val})):null;
						break;
					case 'time':
						this.time = this.val;
						break;
					case 'date':
						this.date = this.val;
						break;
					case 'region':
						this.region = this.val;
						break;
					case 'multiSelector':
						this.multiSelector = this.val;
						break;
					default:
						break;
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
.fww-select-com{
	padding-bottom: 16px;
	position: relative;
	color: #000;
	&.uni-easyinput-error{
		.fww-select-com_hint{
			display: none !important;
		}
	}
}
.fww-select-com_content{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	flex-wrap: nowrap;
	padding-left: 5px;
	padding-bottom: 5px;
	border-bottom: 1px solid #999;
	.fww-select-com_content-select{
		box-sizing: border-box;
		min-height: 20px;
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		flex-wrap: nowrap;
		padding-left: 24px;
		.fww-select-com_content-select-placeholder{
			flex: 1;
			font-size: 16px;
			line-height: 18px;
			color: #808080;
			white-space: nowrap;
			padding: 7px 5px 6px 0;
			overflow: hidden;
			text-overflow: ellipsis;
		}
		.fww-select-com_content-select-input{
			flex: 1;
			font-size: 16px;
			line-height: 18px;
			white-space: pre-wrap;
			word-break: break-all;
			padding: 7px 5px 6px 0;
		}
		.fww-select-com_content-select-suffix{
			font-size: 16px;
			line-height: 18px;
			white-space: nowrap;
			padding: 8px 4px 0 0;
		}
	}
}
.fww-select-com-label {
	box-sizing: border-box;
	color: #666;
	font-size: 16px;
	font-weight: bolder;
	letter-spacing: 1px;
	line-height: 22px;
	width: 80px;
	text-align: justify;
	-ms-text-align-last: justify;
	-o-text-align-last: justify;
	-moz-text-align-last: justify;
	-webkit-text-align-last: justify;
	text-align-last: justify;
	padding-right: 2px;
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 33px;
	.fww-select-com-label-text {
		width: 80px;
		white-space: pre-wrap;
	}
}
.fww-select-com_hint {
	position: absolute;
	right: 10px;
	bottom: 0px;
	font-size: 13px;
	line-height: 14px;
	letter-spacing: 1px;
}
</style>
