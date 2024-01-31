<template>
  <view class="container">
		<view class="order-wrap" v-for="(item,index) in orderData" :key="index">
			<view class="order-item">
			  <image class="product-image" src="../../../static/AI.png" mode="scaleToFill"></image>
			  <view class="product-info">
				  <view class="product-left">
				  	<text class="product-name">{{item.llywmc}}</text>
				  	<text class="product-quantity">数量：1</text>
				  	<text class="product-time">{{timeStamp(item.cjsj)}}</text>
				  </view>
				  <view class="product-right">
				  	<text :class="item.zt==1?'order-status':'order-nostatus'">{{item.zt==1?'已完成':'进行中'}}</text>
				  </view>
			  </view>
			</view>
			<view class="order-summary">
				<view class="">
					<text class="order-ywbh">业务编号：{{item.ywbh}}</text>
				</view>
			  <view class="order-kp" v-if="item.zt==1" @click="seeFn(item.zjlj,item.zgmc)">
			  	查看
			  </view>
			</view>
			<view class="order-describe">
				<text class="order-zgmc">内容描述：{{item.zgmc}}</text>
			</view>
		</view>
		<view class="loadmore" v-if="orderData.length>4">
			<uni-load-more iconType="auto" :status="status" />
		</view>
  </view>
</template>

<script>
	export default{
		data(){
			return{
				orderData:[],
				pageSize:5,
				pageNum:0,
				status:'more',
			}
		},
		onReachBottom() {
			if(this.orderData.length>4){
				this.status='loading'
				this.pageNum++
				this.$http.post('/business/greetingCard/getCard',{
					pageSize:this.pageSize,
					pageNum:this.pageNum
				}).then(res=>{
					if(res.length>0){
						this.status='more'
						this.orderData=this.orderData.concat(res.zjljs)
						this.$forceUpdate();
					}else{
						this.status='noMore'
					}
				})
			}
		},
		onShow() {
			this.$http.post('/business/greetingCard/getCard',{
				pageSize:this.pageSize,
				pageNum:this.pageNum
			}).then(res=>{
				console.log(res)
				if(res){
					this.orderData=res.zjljs
				}else{
					uni.showModal({
						title:'提示',
						content:'暂无制作!',
						showCancel:false,
						success: (res1) => {
							if(res1.confirm){
								uni.navigateBack()
							}
						}
					})
				}
			})
		},
		onPullDownRefresh() {
			this.$http.post('/business/greetingCard/getCard',{
				pageSize:this.pageSize,
				pageNum:this.pageNum
			}).then(res=>{
				uni.stopPullDownRefresh()
				console.log(res)
				if(res){
					this.orderData=res.zjljs
				}else{
					uni.showModal({
						title:'提示',
						content:'暂无制作!',
						showCancel:false,
						success: (res1) => {
							if(res1.confirm){
								uni.navigateBack()
							}
						}
					})
				}
			})
		},
		methods:{
			//时间转化为标准的北京时间
			timeStamp(data){
				var time = new Date(data);
				var y = time.getFullYear();
				var m = time.getMonth()+1;
				var d = time.getDate();
				var h = time.getHours();
				var mm = time.getMinutes();
				var s = time.getSeconds();
				return y+'-'+this.addFn(m)+'-'+this.addFn(d)+' '+this.addFn(h)+':'+this.addFn(mm)+':'+this.addFn(s);
			},
			addFn(m){
				return m<10?'0'+m:m 
			},
			seeFn(imgurl,zgmc){
				//跳到展示页面
				uni.navigateTo({
					url:`/pages/subPackages/cardlist/cardimg?imgurl=${imgurl}&zgmc=${zgmc}`
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: #eeeeee;
  min-height: 100vh;
}
.header {
  display: flex;
  justify-content: center;
  padding: 8px 0;
  background-color: #2196f3;
  border-radius: 6px;
  margin-bottom: 10px;
  color: #ffffff;
}
.order-wrap{
	border-radius: 6px;
	background-color: #ffffff;
	margin-bottom: 8px;
	.order-item {
	  display: flex;
	  padding: 16px;
	  margin-bottom: 5px;
	  
	  .product-image {
	    width: 100px;
	    height: 100px;
	    border-radius: 6px;
	  }
	  
	  .product-info {
	    display: flex;
	    flex-direction: row;
	    flex-wrap: nowrap;
	  }
	  .product-left{
	  	display: flex;
	  	flex-direction: column;
	  	justify-content: space-between;
	  	padding-left: 16px;
	  	.product-name {
	  	  font-size: 16px;
	  	  color: #000000;
	  	  font-weight: bold;
	  	}
	  	
	  	.product-time,
	  	.product-quantity {
	  	  font-size: 14px;
	  	  color: #000000;
	  	}
	  }
	  .product-right{
	  	display: flex;
	  	flex-direction: column;
	  	justify-content: space-between;
	  	.order-status{
	  		font-size: 16px;
	  		color: #4cd964;
	  		font-weight: bold;
	  	}
		.order-nostatus{
			font-size: 16px;
			color: orange;
			font-weight: bold;
		}
	  }
	}
	.order-summary {
	  display: flex;
	  align-items: center;
	  padding: 8px 16px;
	  .order-kp {
		margin-left: 32px;
	    font-size: 16px;
	    color: #ffffff;
		padding: 4px;
		background-color: #4baffe;
		text-align: center;
		border-radius: 4px;
	  }
	}
	.order-describe{
		padding: 0 16px 8px 16px;
	}
}
</style>