<template>
	<view class="content">
		<div class='title'></div>
		<uni-list class="fww-list-1">
			<uni-list-item v-for="item in listThird" :ellipsis="1" link >
				<template v-slot:body>
					<uni-icons type="person-filled" style="margin-right: 8px;"></uni-icons>
					<text class="slot-box slot-text color-666 font-15"  style="margin-left: 0">{{item.user}}</text>
				</template>
			</uni-list-item>
		</uni-list>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				listThird:[]
			}
		},
		onLoad(opt){
			this.queryinfo()
		},
		methods: {
			queryinfo(){
				this.$http.post('/zykj/tyzy/getZyList', {}).then(res => {
					this.listThird = res
				
				})
				
			},
		}
	}
</script>

<style lang="scss" scoped>
.content{
	padding-top: 10px;
}
</style>
