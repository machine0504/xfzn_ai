<template>
	<view class="">
		<template v-if="sylist.length>0">
			<uni-card :title="item.grqch" :sub-title="'角色:'+item.grlb" :extra="'序号:'+(index+1)" v-for="(item,index) in sylist" :key="index">
				<view class="">认知智能收入金额:<text class="money">￥{{item.srje}}</text></view>
				<view class="">分润金额:<text class="money">￥{{item.frje}}</text></view>
				<view class="">收入日期:{{item.cjsj}}</view>
				<view class="">说明:{{item.sm}}</view>
			</uni-card>
			<view class="pagenation" v-if="pageTotal>1">
				<uni-pagination v-model="currPageNo" :pageSize="pageSize" :show-icon="true" :total="total" @change="swtichPage" />
			</view>
		</template>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				currPageNo:1,
				pageTotal:1,
				total:0,
				pageSize:5,
				sylist:[]
			}
		},
		onShow() {
			this.http.post('/fwwtjbb/getMyFenrunReport',{
				currPageNo:this.currPageNo,
				pageSize:this.pageSize
			}).then(res=>{
				console.log(res)
				if(res){
					if(res.rows.length>0){
						this.sylist=res.rows
						this.total=res.total
						this.pageTotal=res.pageTotal
					}else{
						uni.showModal({
							title:'提示',
							content:'暂无收益记录',
							showCancel:false,
							success: (res) => {
								if(res.confirm){
									uni.navigateBack()
								}
							}
						})
					}
				}
			})
		},
		methods:{
			swtichPage(){
				this.http.post('/fwwtjbb/getMyFenrunReport',{
					currPageNo:this.currPageNo,
					pageSize:this.pageSize
				}).then(res=>{
					console.log(res)
					if(res){
						this.sylist=res.rows
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.money{
		font-size: 18px;
		color: #dd524d;
	}
	.pagenation{
		position: fixed;
		z-index: 99;
		bottom: 16px;
		width: 100%;
	}
</style>