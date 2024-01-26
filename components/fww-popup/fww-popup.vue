<template>
	<uni-popup ref="popup" background-color="#f5f5f5" :is-mask-click="false">
		<view class="popup-content">
			<template v-if="type==='invoice'">
				<Invoice :data="data" @close="close"></Invoice>
			</template>
		</view>		
	</uni-popup>
</template>

<script>
import Invoice from './invoice.vue';
export default {
	name:"fww-popup",
	components:{Invoice},
	data() {
		return {
			type:'',
			data:{}
		};
	},
	methods:{
		async open(data){
			this.data = data.data;
			this.type = data.type;
			await this.$refs.popup.open('bottom');
		},
		async close(data){
			this.data = '';
			this.type = {};
			console.log('pop',data)
			if(data&&data.type){
				if(data.type==='success'){
					await this.$emit('success',data.data);
				}else if(data.type==='fail'){
					await this.$emit('fail',data.data);
				}
			}
			this.$refs.popup.close();
		},
	}
};
</script>

<style lang="scss" scoped>
.popup-content{
	overflow: hidden;
	overflow-y: scroll;
}
</style>
