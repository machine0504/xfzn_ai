<template>
	<view class="content">
		<view class="wrap">
			<uni-group title="个人基本信息展示" v-if="grInfo && grInfo.dwinfo.dwlb == '有房家庭'" mode="card">
				<view class="item" v-if="grInfo.grlb">
					<view class="title">个人类别:</view>
					<view class="input"><fww-input :value="grInfo.grlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.grqch">
					<view class="title">个人全称:</view>
					<view class="input"><fww-input :value="grInfo.grqch" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.zjlb">
					<view class="title">证件类别:</view>
					<view class="input"><fww-input :value="grInfo.zjlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.zjhm">
					<view class="title">证件号码:</view>
					<view class="input"><fww-input :value="grInfo.zjhm.replace(/^(.{6})(?:\w+)(.{4})$/, '\$1******\$2')" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.yddhhm">
					<view class="title">联系电话:</view>
					<view class="input"><fww-input :value="grInfo.yddhhm" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.grxh">
					<view class="title">个人序号:</view>
					<view class="input"><fww-input :value="grInfo.grxh" disabled autoHeight type="textarea"></fww-input></view>
				</view>
			</uni-group>
			<uni-group title="单位基本信息展示" v-if="grInfo && grInfo.dwinfo.dwlb != '有房家庭'" mode="card">
				<view class="item" v-if="grInfo.dwinfo.dwlb">
					<view class="title">单位类别:</view>
					<view class="input"><fww-input :value="grInfo.dwinfo.dwlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dwinfo.dwqch">
					<view class="title">单位全称:</view>
					<view class="input"><fww-input :value="grInfo.dwinfo.dwqch" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dwinfo.zjlb">
					<view class="title">证件类别:</view>
					<view class="input"><fww-input :value="grInfo.dwinfo.zjlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dwinfo.zjhm">
					<view class="title">证件号码:</view>
					<view class="input"><fww-input :value="grInfo.dwinfo.zjhm" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dwinfo.dwxh">
					<view class="title">单位序号:</view>
					<view class="input"><fww-input :value="grInfo.dwinfo.dwxh" disabled autoHeight type="textarea"></fww-input></view>
				</view>
			</uni-group>
			<uni-group :title="grInfo.dwinfo.dwlb != '有房家庭'?'单位成员':'家庭成员'" mode="card">
				<uniCollapse accordion>
					<uniCollapseitem :title="item.grqch + '(' + item.js + ')'" v-for="(item, index) in dwPersonList.gr" :key="index">
						<view style="padding: 15px;">
							<text style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">个人序号:{{ item.grxh }}</text>
						</view>
						<view style="padding: 15px;">
							<text style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">联系电话:{{ item.yddhhm }}</text>
						</view>
					</uniCollapseitem>
				</uniCollapse>
			</uni-group>
			<uni-group title="单位切换" mode="card">
				<radio-group @change="radioChange">
					<label @click="changeDw(item)" class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in dwList" :key="index" style="display: flex;">
						<view style="margin-bottom: 16px;"><radio color="#4baffe" :value="item.dwqch" :checked="index === current" /></view>
						<view>{{ item.dwlb.indexOf('有房家庭') == -1 ? item.dwlb + '-' : '' }}{{ item.dwlb.indexOf('有房家庭') == -1 ?item.dwqch:item.dwlb }}</view>
					</label>
				</radio-group>
			</uni-group>
		</view>
	</view>
</template>

<script>
import uniCollapse from '@/uni_modules/uni-collapse/components/uni-collapse/uni-collapse.vue';
import uniCollapseitem from '@/uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.vue';
import store from '@/store/index.js';
export default {
	data() {
		return {
			grInfo: null,
			dwList: [],
			dwPersonList: [],
			current: 0,
			//获取当前登录人的单位下面的所有人
			personcurrPageNo: 1,
			personpageSize: 20,
			personpageTotal: 1,
			//查询当前用户的所有单位
			dwcurrPageNo: 1,
			dwpageSize: 20,
			dwpageTotal: 1
		};
	},
	components: {
		uniCollapse,
		uniCollapseitem
	},
	async onShow() {
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		this.dwList=this.grInfo.ssdwlb
		////获取单位成员列表
		await this.$http.get('/zt/dw/getDwAndAllGr').then(async res => {
				console.log(123, res);
				this.dwPersonList = res;
		})
		  //当前单位对应
		  this.dwList.map((v, i) => {
			  if (v.dwxh === this.grInfo.dwinfo.dwxh) {
				this.current = i;
				return
			  }
		  });
	},
	methods: {
		async changeDw(item) {
	      await this.$http.post('/zt/dw/changeNewDw',item).then(async res=>{
			//保存token
			await this.$store.commit('moduleLogin/setToken', res.token);
			await this.$store.commit('moduleLogin/setLogin', true);
			await this.$api.getLoginedUserInfo().then(async res5 => {
				res5.userinfo.dqdwlb = res5.dwinfo.dwlb;
				await this.$store.commit('moduleGrInfo/setGrInfo', res5);
				uni.showToast({
					title:'单位切换成功',
					success() {
						uni.switchTab({
							url:'/pages/mine/mine'
						})
					}
				})
			});
	      })
		}
	}
};
</script>
<style lang="scss" scoped>
.content {
	// padding: 16px;
	.wrap {
		.item {
			display: flex;
			flex-direction: row;
			flex-wrap: nowrap;
			justify-content: space-around;
			align-items: center;
			.title {
				width: 25%;
			}
			.input {
				width: 75%;
			}
		}
	}
}
</style>
