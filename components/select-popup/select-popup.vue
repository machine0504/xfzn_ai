<template>
	<view class="select-popup-container">
		<uni-popup ref="selectPopup" type="bottom">
			<view class="select-popup-section">
				<view class="select-popup-title-section">
					<text class="select-popup-title-txt select-popup-cancel" @tap="closePopup('cancel')" style="color: #dd524d;">取消</text>
					<text class="select-popup-title-txt select-popup-title">{{selectTitle}}</text>
					<text class="select-popup-title-txt select-popup-sure" @tap="closePopup('sure')" style="color: #4baffe;">确定</text>
				</view>
				<view class="select-popup-main">
					<view class="select-popup-main-container">
						<label class="select-popup-main-label" v-for="(item,index) in selectItems" :key="index" @click="labelClickFn(item)">
							<view class="l">
								{{item[selectItemsText]}}
							</view>
							<view class="r">
								<uni-icons v-if="isCheckedFn(item[selectItemsValue])" type="checkbox-filled" color="#4cd964" size="30"></uni-icons>
							</view>
						</label>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>	
</template>

<script>
/**
* SelectPopup 弹出选择
*/
export default{
	name:"SelectPopup",
	props:{
		title:{
			type: String,
			default:'请选择'
		},
		items:{
			type: Array,
			default () {
				return []
			}
		},
		itemsValue:{
			type: String,
			default:'value'
		},
		itemsText:{
			type: String,
			default:'text'
		},
		checked:{
			type: Array,
			default () {
				return []
			}
		},
		callbackObj:{
			default:null
		},
		config: {
			type: Object,
			default: {
				title:"请选择",
				items:[],
				itemsValue:"value",
				itemsText:"text",
				checked:[],
				callbackObj:null
			}
		},
	},
	created() {
		this.selectTitle = this.title;
		this.selectItems = this.items;
		this.selectItemsValue = this.itemsValue;
		this.selectItemsText = this.itemsText;
		this.checkedArr = this.checked;
		this.selectCallbackObj = this.callbackObj;
		this.selectConfig = this.config;	
	},
	data(){
		return {
			selectTitle:'',
			selectItems:[],
			selectItemsValue:'',
			selectItemsText:'',
			checkedArr:[],
			selectCallbackObj:{},
			selectConfig:{}
		}
	},
	methods:{
		open(configData={}){
			this.selectConfig = {...this.selectConfig,...configData};
			this.selectTitle = this.selectConfig.title?this.selectConfig.title:this.selectTitle;
			this.selectItems = (this.selectConfig.items&&this.selectConfig.items.length>0)?this.selectConfig.items:this.items;
			this.selectItemsValue = this.selectConfig.itemsValue?this.selectConfig.itemsValue:this.selectItemsValue;
			this.selectItemsText = this.selectConfig.itemsText?this.selectConfig.itemsText:this.selectItemsText;
			this.checkedArr = (this.selectConfig.checked&&this.selectConfig.checked.length>0)?this.selectConfig.checked:this.checkedArr;
			this.selectCallbackObj = this.selectConfig.selectCallbackObj?this.selectConfig.selectCallbackObj:this.selectCallbackObj;
			console.log('初始化:',this.selectConfig)
			this.$refs.selectPopup.open();
			this.$emit('popShow',{show:true});
		},
		closePopup(action=''){
			if(action&&action==='sure'){
				let checkedObjArr = [];
				this.selectItems.forEach(val=>{
					if(this.checkedArr.indexOf(val[this.selectItemsValue])!=-1){
						checkedObjArr.push(val);
					}
				})
				this.$emit('change',this.checkedArr,this.selectCallbackObj);
				this.$emit('changeItems',checkedObjArr,this.selectCallbackObj);
				this.$refs.selectPopup.close();
				this.$emit('popShow',{show:false});
			}else{
				this.$refs.selectPopup.close();
				this.$emit('popShow',{show:false});
			}
		},
		labelClickFn(item){
			let itemIndex = this.checkedArr.indexOf(item[this.selectItemsValue]);
			if(itemIndex!=-1){
				this.checkedArr.splice(itemIndex,1);
			}else{
				this.checkedArr.push(item[this.selectItemsValue]);
			}
		},
		isCheckedFn(val){
			if(this.checkedArr.indexOf(val)!=-1){
				return true
			}
			return false
		}
	}
}
</script>

<style lang="scss">
.select-popup-section{
	max-height: 50vh;
	min-height: 250px;
	background-color: #FFF;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	z-index: 100;
}
.select-popup-title-section{
	padding: 10px 16px;
	border-bottom: 1px #f2f2f2 solid;
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.select-popup-title-txt{
	font-size: 32rpx;
}
.select-popup-title{
	font-size:32rpx;
}
.select-popup-main{
	padding: 0 16px;
	flex: 1;
	box-sizing: border-box;
	overflow: hidden;
	overflow-y: scroll;
	.select-popup-main-container{
		.select-popup-main-label{
			display: flex;
			justify-content: flex-start;
			align-items: flex-start;
			padding: 8px 0;
			border-bottom: 1px solid #eee;
			&:last-child{
				border-bottom: 1px solid transparent;
			}
			.l{
				flex: 1;
				word-break: break-all;
				line-height: 25px;
			}
			.r{
				min-width: 30px;
				height: 25px;
				margin-left: 10px;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}
	}
}

</style>