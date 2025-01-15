<template>
	<view class="main" style="padding: 0 12px;">
		<uni-notice-bar v-if="acctStat==1" show-icon text="待分账金额将于隔天10点左右会划转到您分账的银行卡,然后清零;如遇周末/节假日可能会有延迟,敬请谅解" />
		<view class="start-btn bg1">
			<view class="iconfont1" v-if="acctStat==1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">总分账金额:{{zfzje}}元</view>
			<view class="iconfont" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">
				账户状态:{{acctStat==0?'暂未开通分账功能':acctStat==1?'正常':acctStat==2?'冻结':'销户'}}
			</view>
			<template v-if="acctStat==1">
<!-- 				<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;" @click="tqMoney">
					点击提取
				</view> -->
			</template>
			<template v-else>
				<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;" @click="goFz">
					前往开通
				</view>
			</template>
		</view>
		<view class="start-btn bg2">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">已分账金额:{{yfzje}}元</view>
<!-- 			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看明细
			</view> -->
		</view>
		<view class="start-btn bg3">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">待分账金额:{{dfzje}}元</view>
<!-- 			<view class="iconfont" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">
				账户状态:{{acctStat==0?'关闭':acctStat==1?'正常':acctStat==2?'冻结':'销户'}}
			</view> -->
		</view>
		<view class="start-btn bg4">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型训练数量:1个</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg5">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型推理数量:1个</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg6">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型销售数量:1个</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg7">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型采购数量:1个</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg8">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型训练排名:第1名</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg9">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型推理排名:第1名</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg10">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型销售排名:第1名</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
		<view class="start-btn bg11">
			<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">微模型采购排名:第1名</view>
			<view class="iconfont" style="color: #000;font-weight: bold;font-size: 18px;margin-top: 8px;">
				查看详情
			</view>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				acctStat:'',//账户状态0-关闭1-正常2-冻结3-销户
				zfzje:1,//总分账金额
				yfzje:0,//已分账金额
				dfzje:0,//待分账金额
				
			}
		},
		onShow() {
			this.$http.get('/model/application/queryAccountBalance').then(res=>{
				console.log(res)
				this.acctStat=res.acctStat
				this.zfzje=res.zfzje
				this.yfzje=res.yfzje
				this.dfzje=res.dfzje
			})
		},
		methods:{
			tqMoney(){
				uni.navigateTo({
					url:'/pages/subPackages/zf/fp'
				})
			},
			goFz(){
				uni.navigateTo({
					url:'/pages/subPackages/grinfo/fzinfo'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.start-btn{
		margin-top: 16px;
		width: 100%;
		height: 120px;
		border-radius: 16px;
		z-index: 99;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// background-size: 500%;
		// animation: gradientBG 15s linear infinite;
	}
	.bg1{
		background: linear-gradient(135deg, #c7e9fb, #a6defa, #80d4f9, #5bc9f8, #35bef7);
	}
	.bg2{
		background: linear-gradient(135deg, #a1c4fd, #c2e9fb);;
	}
	.bg3{
		background: linear-gradient(135deg, #c850c0, #4158d0);
	}
	.bg4{
		background: linear-gradient(135deg, #ff9a9e, #fad0c4);
	}
	.bg5{
		background: linear-gradient(135deg, #f6d365, #fda085);
	}
	.bg6{
		background: linear-gradient(135deg, #a8e063, #56ab2f);
	}
	.bg7{
		background: linear-gradient(135deg, #292a3a, #536976);
	}
	.bg8{
		background: linear-gradient(135deg, #001f3f, #0088a9, #00c9a7, #92d5c6, #ebf5ee);
	}
	.bg9{
		background: linear-gradient(135deg, #ff00cc, #ffcc00, #00ffcc, #ff0066);
	}
	.bg10{
		background: linear-gradient(135deg, #272727, #4a4a4a, #6d6d6d, #909090, #b3b3b3, #d6d6d6, #f9f9f9);
	}
	.bg11{
		background: linear-gradient(135deg, #ffbe0c, #ffda0c, #fff70c, #c2ff0c, #7aff0c);
	}
</style>