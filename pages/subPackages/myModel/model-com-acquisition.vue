<template>
	<view class="com-view">
		<button class="save-btn" @click="addDataList">
			<uni-icons type="plusempty" size="16" color="#ffffff" />添加数据分类
		</button>
		<view class="data-set" v-for='item in datalist' :key="item.zgxh">
			<view class="data-set-item data-set-item-name">
				<view class="item-l">
					<text>数据分类名称:</text>
				</view>
				<view class="item-r">
					<text>{{item.zgmc}}</text>
					
				</view>
			</view>
			<view class="data-set-item data-set-item-id">
				<view class="item-l">
					<text>数据分类ID:</text>
				</view>
				<view class="item-r">
					<text>{{item.zgxh}}</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-type">
				<view class="item-l">
					<text>数据集类型:</text>
				</view>
				<view class="item-r">
					<text v-if="ywxlxh == '30010121'">图片</text>
					<text v-if="ywxlxh == '30010120'">文本</text>
					<text v-if="ywxlxh == '30010122'">声音</text>
					<text v-if="ywxlxh == '30010123'">视频</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-mark">
				<view class="item-l">
					<text>已上传数据量:</text>
				</view>
				<view class="item-r">
					<text>{{item.datalist}}</text>
				</view>
			</view>
			<view class="data-set-item data-set-item-btns">
				<view class="item-l">
					<text>操作:</text>
				</view>
				<view class="item-r">
					<text class='model-button-delete' @click='deletList(item)'>注销</text>
					<text class='model-button-query' @click='queryImgList(item)'>查看</text>
					<text class='model-button-query' @click='changeImg(item)'>上传</text>
				</view>
			</view>
		</view>
		<uni-popup ref="dialogInput" type="dialog">
		    <uni-popup-dialog ref="inputClose"  mode="input" title="数据分类名称" :value="dataname"
		    	placeholder="请输入数据分类名称" @confirm="dialogInputConfirm"></uni-popup-dialog>
		</uni-popup>
	</view>
</template>

<script>
import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
import  unloadlistfn  from '../../../common/uploadlist.js';
import  newUploadList  from '../../../common/newUploadList.js';
export default {
	components: {
		uniPopupDialog
	},
	data() {
		return {
			dataSet:[],
			dataname:'',
			listtype:''
		};
	},
	props:{
		ywbh:{
			type:String||Number||Object,
			default:()=>{return null}
		},
		ywxlxh:{
			type:String||Number||Object,
			default:()=>{return null}
		},
		datalist:{
			type:Array,
			default:()=>{return []}
		},
	},
	onLoad() {
		if(this.ywxlxh == '30010121'){
			this.listtype = '图片'
		}
		if(this.ywxlxh == '30010120'){
			this.listtype = '文本'
		}
		if(this.ywxlxh == '30010122'){
			this.listtype = '声音'
		}
		if(this.ywxlxh == '30010123'){
			this.listtype = '视频'
		}
	},
	methods:{
		addDataList(){
			this.$refs['dialogInput'].open()
		},
		dialogInputConfirm(val) {
			if(val==''||val==null||val==undefined){
				return false
			}
			// 关闭窗口后，恢复默认内容
			this.$http.post('/model/category/add',{ywbh:this.ywbh,zgmc:val}).then(wj=>{
				this.$refs['dialogInput'].close()
				this.$emit('queryData')
				
			})
		},
		deletList(item){
			this.$http.post('/model/category/del',{zgxh:item.zgxh}).then(wj=>{
				this.$emit('queryData')
				
			})
			this.$emit('queryData')
		},
		queryImgList(item){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}&ywxlxh=${this.ywxlxh}`,
			})
		},
		async changeImg(item){
			console.log(item)
			let imgList = []
			let sounds = []
			if(this.ywxlxh == '30010121'){
				imgList =  await newUploadList.changeFile('img',27)
			}
			if(this.ywxlxh == '30010122'){
				uni.navigateTo({url: `/pages/subPackages/myModel/soundView?zgxh=${item.zgxh}&ywbh=${this.ywbh}&zgmc=${item.zgmc}&ywxlxh=${this.ywxlxh}&type=index`})
				return false
			}
			uni.showLoading({ })
			let Base64List = await newUploadList.fileToBase64(imgList)
			uni.showLoading({ })
			let data = await newUploadList.httpUpFile('/addDataSetsV2',{classification:item.zgxh+'', ywbh:this.ywbh,files:Base64List})
			this.$emit('queryData')
			
		},
	}
};
</script>

<style lang="scss" scoped>
.data-set{
	margin: 10px 0;
	background-color: #fff;
	padding: 5px;
	border-radius: 4px;
	.data-set-item{
		display: flex;
		justify-content: space-between;
		.item-l{
			
		}
		.item-r{
			
		}
		&.data-set-item-btns{
			.item-r{
				display: flex;
			}
		}
	}
}
.model-input-btn{
	height: 32px;
	font-size: 14px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
}
.model-button-query{
	width: 70rpx;
	text-align: center;
	height: 100%;
	line-height: 100%;
	color: #33aef3;
	font-size: 30rpx;
	float: right;
}
.model-button-delete{
	width: 70rpx;
	text-align: center;
	height: 100%;
	line-height: 100%;
	color: #f56c6c;
	font-size: 30rpx;
	float: right;
}
</style>
