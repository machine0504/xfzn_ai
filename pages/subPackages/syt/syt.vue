<template>
	<view class="page">
		<view class="price-count-down">
			<view class="price">
				<text class="min">￥</text>
				<text class="max">{{vipLevel.je}}</text>
			</view>
			<view class="count-down">
				<view class="title">支付剩余时间</view>
				<view class="count">
					<text class="time">{{hour}}</text>
					<text class="dot">:</text>
					<text class="time">{{min}}</text>
					<text class="dot">:</text>
					<text class="time">{{sec}}</text>
				</view>
			</view>
		</view> 
		<!-- 支付方式列表 -->
		<view class="pay-way">
			<view class="pay-list">
				<view class="list" v-for="(item,index) in PayList" 
				@click="onPayWay(item,index)"
				:key="index">
					<view class="pay-type">
						<image :src="item.icon" mode=""></image>
						<text>{{item.name}}</text>
					</view>
					<view class="check">
						<text class="iconfont" :class="PayWay === index ? 'icon-checked action':'icon-check'"></text>
					</view>
				</view>
			</view>
		</view>
		<view class="pay-submit">
			<!-- <view class="submit" @click="onSubmit">微信支付￥{{vipLevel.je}}</view> -->
			<button @click="onSubmit" class="submit" type="primary">微信支付￥{{vipLevel.je}}</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				PayList: [
					{
						icon: '/static/wx_pay.png',
						name: '微信支付',
					}
					// ,{
					// 	icon: '/static/zfb_pay.png',
					// 	name: '支付宝支付',
					// }
				],
				PayWay: 0,
				PayPirce: `微信支付￥299.00`,
				CountDown: 1000,
				day: 0,
				hour: 0,
				min: 0,
				sec: 0,
				vipLevel:{}
			};
		},
		onLoad(option){
			console.log(option.vipLevel)
			this.vipLevel=JSON.parse(option.vipLevel)
			// console.log(JSON.parse(option.))
		},
		onShow(){
			this.CountDownData();
		},
		methods:{
			/**
			 * 支付方式切换点击
			 */
			onPayWay(item,index){
				this.PayWay = index;
				this.PayPirce = `${item.name}￥299.00`
			},
			/**
			 * 倒计时
			 */
			CountDownData(){
				let timer=setTimeout(() =>{
					this.CountDown--;
					this.day = parseInt(this.CountDown / (24*60*60))
					this.hour = parseInt(this.CountDown / (60 * 60) % 24);
					this.min = parseInt(this.CountDown / 60 % 60);
					this.sec = parseInt(this.CountDown % 60);
					if(this.CountDown <= 0){
						clearTimeout(timer)
						uni.showToast({
							title:'支付超时',
							icon:'error',
							duration:15000
						})
						uni.navigateBack()
					}
					this.CountDownData();
				},1000)
			},
			/**
			 * 支付点击
			 */
			async onSubmit(){
				let orderObj={}
				orderObj={
					vipLevel:this.vipLevel,
					openid:this.$store.getters['moduleLogin/getOpenid'],
					paytype:'wxpay'
				}
				await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
					await this.$util.pay(order).then(async res=>{
						await uni.showModal({
							title:'提示',
							content:res,
							showCancel:false,
							success: (res) => {
								if(res.confirm){
									uni.switchTab({
										url:'/pages/mine/mine'
									})
								}
							}
						})
					}).catch(err=>{
						uni.showToast({
							title:err,
							icon:'error',
						})
					})
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	@import 'syt.scss';
	@import 'font.scss';
</style>
