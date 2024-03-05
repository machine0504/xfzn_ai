<template>
	<view class='model-page'>
		<view class='model-class'>
			<view @click="createModel('text')" class='model-class-item margin-class'>
				<image src="../../../static/modelimg.jpg" mode="scaleToFill" style="width: 320rpx;height: 320rpx;">
				</image>
				<view class='model-item-css'>
					<text>文本分类</text>
				</view>
			</view>
			<view @click="createModel('img')" class='model-class-item'>
				<image src="../../../static/mdeo_people.jpg" mode="scaleToFill" style="width: 320rpx;height: 320rpx;">
				</image>
				<view class='model-item-css'>图片分类</view>
			</view>
		</view>
		<view class='model-class'>
			<view @click="createModel('sound')" class='model-class-item margin-class'>
				<image src="../../../static/shenyin.jpg" mode="scaleToFill" style="width: 320rpx;height: 320rpx;">
				</image>
				<view class='model-item-css'>
					<text>声音分类</text>
				</view>
			</view>
			<view @click="createModel('video')" class='model-class-item'>
				<image src="../../../static/video.jpg" mode="scaleToFill" style="width: 320rpx;height: 320rpx;">
				</image>
				<view class='model-item-css'>视频分类</view>
			</view>
		</view>
		<view class='model-list-title'>我的已有应用</view>
		<view class='model-list-type'>
			<view @click="changeActive('图片分类')" :class="{'active-button':active=='图片分类'}" class='model-list-button margin-class-button'>
				图片分类
			</view>
			<view  @click="changeActive('文本分类')" :class="{'active-button':active=='文本分类'}" class='model-list-button margin-class-button'>
				文本分类
			</view>
			<view   @click="changeActive('声音分类')" :class="{'active-button':active=='声音分类'}" class='model-list-button margin-class-button'>
				声音分类
			</view>
			<view   @click="changeActive('视频分类')" :class="{'active-button':active=='视频分类'}" class='model-list-button margin-class-button'>
				视频分类
			</view>
		</view>
		<view v-if='modellist.length&&modellist.length>0' class='model-list-table'>
		    <view v-for='(item,index) in modellist' :key="item.zgmc" class='model-table-item'>
				<view class='model-table-tr'>
					<view class='model-table-tr-icon'></view>
					{{item.zgmc}}<view class='changebutton' @click='changeName(item)'>(修改名称)</view>
				</view>
				<view class='model-table-td'>
					<!-- 调试次数:1|上传数据量:200|通过率:80% -->
					创建时间:{{item.cjsj}}
				</view>
				<view class='model-table-border'></view>
				<view class='model-table-button'>
					
					<view class='model-button-query' @click='goDetail(item)'>查看</view>
					
					<!-- <view class='model-button-delete'>删除</view> -->
				</view>
				
			</view>
		</view>
		<view v-else class='model-list-info'>
			<view class='model-info-item'><uni-icons type="gift" size="40" color="#333333" /></view>
			<view class='model-info-item'>暂无已有{{active}}</view>
		</view>
		<uni-popup ref="dialogInput" type="dialog">
		    <uni-popup-dialog ref="inputClose"  mode="input" title="应用名称" :value="modelName"
		    	placeholder="请输入应用名称" @confirm="dialogInputConfirm"></uni-popup-dialog>
		</uni-popup>
		
		<uni-popup ref="ModelInput" type="dialog">
		    <uni-popup-dialog ref="inputClose"  mode="input" title="应用名称" 
		    	placeholder="请输入应用名称" @confirm="ModelConfirm"></uni-popup-dialog>
		</uni-popup>
	</view>
</template>

<script>
import uniPopupDialog from '@/uni_modules/uni-popup/components/uni-popup-dialog/uni-popup-dialog';
export default {
	data() {
		return {
			active:'图片分类',
			modellist:[],
			ywxlxh:'30010121',
			modelName:'',
			ywbh:null,
		};
	},
	components: {
		uniPopupDialog
	},
	onLoad(option) {
		this.queryModel()
	},
	methods:{
		goAcquisitionFn(){
			uni.navigateTo({
				url:'/pages/subPackages/myModel/index'
			})
		},
		changeName(item){
			this.ywbh = item.ywbh
			this.$refs['dialogInput'].open()
		},
		createModel(text){
			if(text!='img'&&text != 'sound'){
				this.$com.showToast('目前仅开放图片和声音小模型,更多内容尽请期待!')
				return false
			}
		    if(text == 'img'){
		    	this.ywxlxh = '30010121'
		    }
		    if(text == 'text'){
		    	this.ywxlxh  = '30010120'
		    }
		    if(text == 'sound'){
		    	this.ywxlxh  = '30010122'
		    }
		    if(text == 'video'){
		    	this.ywxlxh  = '30010123'
		    }
			this.$refs['ModelInput'].open()
		
		},
		queryModel(){
			this.$http.post('/model/application/queryModelApp',{pageNum:1,pageSize:20,ywxlxh:this.ywxlxh}).then(res=>{
				this.modellist = res
			})
		},
		goDetail(item){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/index?ywxlxh=${this.ywxlxh}&ywbh=${item.ywbh}&zgmc=${item.zgmc}`,
			})
		},
		changeActive(text){
			this.active = text
			if(text == '图片分类'){
				this.ywxlxh = '30010121'
			}
			if(text == '文本分类'){
				this.ywxlxh  = '30010120'
			}
			if(text == '声音分类'){
				this.ywxlxh  = '30010122'
			}
			if(text == '视频分类'){
				this.ywxlxh  = '30010123'
			}
			this.queryModel()
		},
		dialogInputConfirm(val) {
			if(val==''||val==null||val==undefined){
				return false
			}
			this.modelName = val
			this.$http.post('/model/application/upAppName',{ywbh:this.ywbh,zgmc:val,zgnr:'暂无'}).then(res=>{
				this.queryModel()
			})
				
			
		},
		ModelConfirm(val){
			if(val==''||val==null||val==undefined){
				return false
			}
			let name = val
			this.$http.post('/iinew/business/getYwbh',{llywmc:'AI创新新建',ywxlxh:this.ywxlxh}).then(res=>{
				let Createywbh = res.ywbh
				this.$http.post('/model/application/createAppName',{ywbh: Createywbh,zgmc:name,zgnr:'暂无'}).then(name=>{
					uni.navigateTo({
					  url: `/pages/subPackages/myModel/index?ywxlxh=${this.ywxlxh}&ywbh=${Createywbh}&zgmc=${val}`,
					})
				})
			})
		},
	}
};
</script>

<style lang="scss" scoped>
.model-page{
	padding-left: 30rpx;
	padding-right: 30rpx;
	background: #ffffff;
	min-height: 100vh;
	padding-bottom: 50rpx;
}
.model-class{
    padding-top: 30rpx;
	display: flex;
	.model-class-item{
		width: 320rpx;
		height: 320rpx;
		border-radius: 20rpx;
		background: red;
		position: relative;
		
		image{
			border-radius: 20rpx;
		}
		.model-item-css{
			width: 320rpx;
			height: 320rpx;
			position: absolute;
			top: 0px;
			left: 0px;
			backdrop-filter: blur(2px);
			z-index: 100;
			border-radius: 20rpx;
			font-size: 32rpx;
			color: #ffffff;
			
			padding-top: 20rpx;
			padding-left: 20rpx;
			box-sizing: border-box;
			z-index: 2;
			
		}
	}
	
}
.margin-class{
	margin-right: 30rpx;
}
.margin-class-button{
	margin-right: 15rpx;
}
.model-list-title{
	font-size: 32rpx;
	color: #0b0b0b;
	display: flex;
	justify-content: flex-start;
	margin-top: 50rpx;
	
}
.model-list-type{
	height:30rpx;
	display: flex;
	margin-top: 20rpx;
}
.model-list-button{
	width: 162rpx;
	height: 60rpx;
	background:#f2f2f2;
	border-radius: 25rpx;
	text-align: center;
	line-height: 60rpx;
	font-size: 22rpx;
	color:#2c2c2c;
	letter-spacing: 2rpx;
}
.active-button{
	color:#ffffff;
	background:#333333;
}
.model-list-info{
	width: 100%;
	
	margin-top: 60rpx;
	background: #f5f6fa;
	height: 200rpx;
	border-radius: 20rpx;
	padding-top: 30rpx;
	box-sizing: border-box;
}
.model-info-item{
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
	width: 100%;
	opacity: 0.5;
}
.model-list-table{
	margin-top: 60rpx;
	.model-table-item{
		width: 100%;
		height: 200rpx;
		box-shadow: 0px 2px 1px -1px  rgba(0, 0, 0, 0.2), 0px 1px 1px 0px  rgba(0, 0, 0, 0.14), 0px 1px 3px 0px  rgba(0, 0, 0, 0.12);
		box-sizing: border-box;
		padding: 30rpx;
		position: relative;
		.model-table-tr{
			height: 40rpx;
			display: flex;
			font-size: 28rpx;
			color: #575757;
			.model-table-tr-icon{
				width: 8rpx;
				height: 32rpx;
				background: #568dea;
				margin-right: 10rpx;
			}
		}
		.model-table-td{
			font-size: 24rpx;
			color:#000000;
			font-weight: bold;
			margin-top: 20rpx;
		}
		.model-table-border{
			width: 100%;
			height: 1rpx;
			background: #efefef;
			margin-top: 20rpx;
			position: absolute;
			bottom: 60rpx;
			left: 0rpx;
		}
		.model-table-button{
			height: 60rpx;
			
			margin-top: 40rpx;
			
			.model-button-query{
				width: 60rpx;
				text-align: center;
				height: 100%;
				line-height: 100%;
				color: #33aef3;
				font-size: 24rpx;
				float: right;
			}
			.model-button-delete{
				width: 60rpx;
				text-align: center;
				height: 100%;
				line-height: 100%;
				color: #f56c6c;
				font-size: 24rpx;
				float: right;
			}
		}
	}
}
.changebutton{
	width: 140rpx;
	text-align: center;
	height: 100%;
	line-height: 100%;
	color: #33aef3;
	font-size: 24rpx;
	float: right;
	margin-left: 5rpx;
}
</style>
