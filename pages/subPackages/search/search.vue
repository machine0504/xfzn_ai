<template>
	<view class="content">
		<view class="">
			<uni-search-bar :focus="true" v-model="searchValue" cancelButton="none" @blur="blur" @confirm="confirm" placeholder="请输入小区/楼盘/地点" bgColor="#eeeeee">
			</uni-search-bar>
		</view>
		<view class="searchtab">
			<view class="history">
				搜索历史
			</view>
			<view class="delete" @click="deleteFn">
				清空
			</view>
		</view>
		<template v-if="searchList.length>0">
			<view class="search-history">
				<view class="item" v-for="(item,index) in searchList" :key="index">
					{{item}}
				</view>
			</view>
		</template>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				searchValue:'',
				searchList:[]
			}
		},
		methods:{
			confirm(e){
				if(this.searchList.length>0){
					if(this.searchValue!=this.searchList[0]){
						this.searchList.unshift(this.searchValue)
						this.$forceUpdate()
					}
				}else{
					this.searchList.unshift(this.searchValue)
					this.$forceUpdate()
				}
			},
			blur(e){
				if(this.searchList.length>0){
					if(this.searchValue!=this.searchList[0]){
						this.searchList.unshift(this.searchValue)
						this.$forceUpdate()
					}
				}else{
					this.searchList.unshift(this.searchValue)
					this.$forceUpdate()
				}
			},
			deleteFn(){
				this.searchList=[]
				this.$forceUpdate()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content{
		padding: 0 16px;
		.searchtab{
			margin-top: 16px;
			display: flex;
			justify-content: space-between;
			align-items: center;
			.history{
				font-size: 20px;
				font-weight: bold;
			}
			.delete{
				font-size: 13px;
				color: #bbb;
			}
		}
		.search-history{
			margin-top: 16px;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			.item{
				padding: 8px 12px;
				background-color: #eee;
				font-size: 14px;
				margin-right: 16px;
			}
		}
	}
</style>