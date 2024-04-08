
<template>
	<view class="fww-house-info-view">
		<view class="fww-forms">
			<uni-forms ref="form" :modelValue="formData">
				<uni-card title="单位基本信息">
					<uni-forms-item name="xzqhxh">
						<view class="item">
							<view class="title">
								<text class="fww-input-com-label-text">行政区划:</text>
							</view>
							<view class="input" style="border-bottom: 1px solid #ccc;">
								<pick-regions  @getRegion="handleGetRegion">
									<h2>{{regionName?regionName:'点击选择省市区'}}</h2>
								</pick-regions>
							</view>
						</view>
					</uni-forms-item>
					<uni-forms-item name="dwqch"><fww-input label="单位全称:" v-model="formData.dwqch" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="zjhm"><fww-input maxlength="18" label="统一社会信用代码:" v-model="formData.zjhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="sshy"><fww-input label="所属行业:" v-model="formData.sshy" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="txdz"><fww-input label="通讯地址:" v-model="formData.txdz" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
				</uni-card>
				<uni-card title="法定代表人信息">
					<uni-forms-item name="fddbrqc"><fww-input label="法定代表人姓名:" v-model="formData.fddbrqc" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrzjhm"><fww-input maxlength="18" label="法定代表人证件号码:" v-model="formData.fddbrzjhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrlxdh"><fww-input maxlength="11" label="法定代表人联系电话:" v-model="formData.fddbrlxdh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
				</uni-card>
				<uni-card title="单位管理员信息">
					<uni-forms-item name="fzrqch"><fww-input label="单位管理员姓名:" v-model="formData.fzrqch" type="textarea" autoHeight></fww-input></uni-forms-item>
					<uni-forms-item name="fzrzjhm"><fww-input maxlength="18" label="单位管理员证件号码:" type="textarea" autoHeight v-model="formData.fzrzjhm"></fww-input></uni-forms-item>
					<uni-forms-item name="fzrlxdh"><fww-input maxlength="11" label="单位管理员联系电话:" v-model="formData.fzrlxdh" type="textarea" autoHeight></fww-input></uni-forms-item>
				</uni-card>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	import pickRegions from '../../components/pick-regions/pick-regions.vue'
	export default{
		components:{ pickRegions },
		data(){
			return{
				grInfo:null,
				region:[],
				formData: {
					dwqch: '',
					zjlb: '统一社会信用代码',
					zjhm: '',
					yyzz: '',
					zzjgdm: '',
					sshy: '',
					fddbrqc: '',
					fddbrzjlb: '居民身份证',
					fddbrzjhm: '',
					fddbrlxdh:'',
					txdz: '',
					qyzzzsh: '',
					fzrqch: '',
					fzrzjhm: '',
					fzrlxdh: '',
					dwlxdh: '',
					xzqhxh:''
				}
			}
		},
		computed:{
			regionName(){
				// 转为字符串
				console.log(23,this.region)
				return this.region.map(item=>item.dickey).join(' ')
			}
		},
		onReady() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			this.formData.fzrqch=this.grInfo.grqch
			this.formData.fzrzjhm=this.grInfo.zjhm
			this.formData.fzrlxdh=this.grInfo.lxdh
			console.log(this.grInfo)
			this.$refs.form.setRules({
				xzqhxh: this.$util.rules({
					label: '行政区划',
					rules: ['required']
				}),
				dwqch: this.$util.rules({
					label: '单位全称',
					rules: ['required']
				}),
				zjhm: this.$util.rules({
					label: '统一社会信用代码',
					rules: ['required', 'length:18']
				}),
				sshy: this.$util.rules({
					label: '所属行业',
					rules: ['required']
				}),
				txdz: this.$util.rules({
					label: '通讯地址',
					rules: ['required']
				}),
				fddbrqc: this.$util.rules({
					label: '法定代表人姓名',
					rules: ['required']
				}),
				fddbrzjhm: this.$util.rules({
					label: '法定代表人证件号码',
					rules: ['required', 'length:18||15', 'idRules']
				}),
				fddbrlxdh: this.$util.rules({
					label: '法定代表人联系电话',
					rules: ['required', 'length:11', 'phoneRules']
				}),
				fzrqch: this.$util.rules({
					label: '单位管理员姓名',
					rules: ['required']
				}),
				fzrzjhm: this.$util.rules({
					label: '单位管理员证件号码',
					rules: ['required', 'length:18||15', 'idRules']
				}),
				fzrlxdh: this.$util.rules({
					label: '单位管理员联系电话',
					rules: ['required', 'length:11', 'phoneRules']
				}),
			});
		},
		methods:{
			// 获取选择的地区
			handleGetRegion(region){
				console.log(12, region);
				if (String(region[2].dicvalue).length == 6) {
					this.baseFormData.xzqhxh = region[2].dicvalue;
				}
				this.region = region;
			},
			validate(){
				return new Promise((resolve,reject)=>{
					this.$refs.form.validate().then(res=>{
						resolve(1)
					}).catch(err=>{
						resolve(0)
					})
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.fww-house-info-view{
		.fww-forms{
			.item{
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
				justify-content: space-around;
				align-items: center;
				.title{
					// width: 20%;
					// text-align: center;
					padding-left: 5px;
					box-sizing: border-box;
					color: #666;
					font-size: 16px;
					font-weight: bold;
					letter-spacing: 1px;
					line-height: 30px;
					min-width: 80px;
					text-align: justify;
					-ms-text-align-last: justify;
					-o-text-align-last: justify;
					-moz-text-align-last: justify;
					-webkit-text-align-last: justify;
					text-align-last: justify;
					padding-right: 2px;
					margin-right: 10px;
					&.is-textarea-label {
						min-height: 27px;
						display: flex;
						justify-content: center;
						align-items: center;
					}
				}
				.input{
					width: 80%;
				}
			}
		}
	}
</style>