<template>
	<view class="fww-house-info-view">
		<view class="fww-forms">
			<uni-forms ref="form" :modelValue="formData">
				<uni-card title="单位基本信息">
					<uni-forms-item name="dwqch"><fww-input label="单位全称:" v-model="formData.dwqch" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="zjhm"><fww-input maxlength="18" label="统一社会信用代码:" v-model="formData.zjhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="sshy"><fww-input label="所属行业:" v-model="formData.sshy" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="txdz"><fww-input label="通讯地址:" v-model="formData.txdz" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="qyzzzsh"><fww-input label="资质证书号:" v-model="formData.qyzzzsh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="dwlxdh"><fww-input label="单位联系电话:" v-model="formData.dwlxdh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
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
export default {
	data() {
		return {
			grInfo: null,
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
				fddbrlxdh: '',
				txdz: '',
				qyzzzsh: '',
				fzrqch: '',
				fzrzjhm: '',
				fzrlxdh: '',
				dwlxdh: '',
				xzqhxh: ''
			}
		};
	},
	onReady() {
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		this.formData.fzrqch = this.grInfo.grqch;
		this.formData.fzrzjhm = this.grInfo.zjhm;
		this.formData.fzrlxdh = this.grInfo.lxdh;
		console.log(this.grInfo);
		this.$refs.form.setRules({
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
			qyzzzsh: this.$util.rules({
				label: '资质证书号',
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
			dwlxdh: this.$util.rules({
				label: '单位联系电话',
				rules: ['required']
			})
		});
	},
	methods: {
		validate() {
			return new Promise((resolve, reject) => {
				this.$refs.form
					.validate()
					.then(res => {
						resolve(1);
					})
					.catch(err => {
						resolve(0);
					});
			});
		}
	}
};
</script>

<style lang="scss" scoped>
</style>
