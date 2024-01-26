<template>
	<view class="calculator-view" v-if="isShow" :style="{'height':safeHeight + 'px'}">
		<view class="calculator-view-t">
			<view class="title-view  uni-px-8 uni-py-10">
				<view class="title-view-l">
					<text >卖方利润计算器</text>
				</view>
				<view class="title-view-r">
					
				</view>
			</view>
			<view class="profit-view uni-pa-7">
				<view class="profit-view-t">
					<text>销售利润</text>
				</view>
				<view class="profit-view-b">
					<text class="jg">{{(formData.I6||formData.I6===0)?formData.I6:'--'}}</text>
					<text class="dw" v-if="formData.I6||formData.I6===0">元</text>
				</view>
				<view class="profit-view-c">
					<text>{{$util.priceUppercase(this.formData.I6)}}</text>
				</view>
			</view>
		</view>
		<view class="calculator-items-view  uni-mx-7 uni-px-5">
			<scroll-view scroll-y="true" :style="{'height':safeHeight - 170 - 61 - 24 +'px'}">
				<view class="fww-forms">
					<uni-forms ref="form" :modelValue="formData">
						<template>
							<uni-section title="购房支出" type="line" class="fww-section"></uni-section>
							<view class="uni-px-3">
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="购入价格" v-model="formData.E1" suffix="元"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="维修基金" v-model="formData.E2" suffix="元"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="契税" v-model="formData.E3" suffix="元"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="贷款利息" v-model="formData.E4" suffix="元"></fww-input>
								</uni-forms-item>
							</view>
						</template>
						<template>
							<uni-section title="售房收入" type="line" class="fww-section"></uni-section>
							<view class="uni-px-3">
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="售房价格" v-model="formData.I3" suffix="元" @change="i4CalculatorFn"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="销售税费" disabled v-model="formData.I4" suffix="元" placeholder="自动计算"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="银行评估价格" v-model="formData.I1" suffix="元" @change="i2CalculatorFn"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="digit" label="可贷款的金额" disabled v-model="formData.I2" suffix="元"  placeholder="自动计算"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-select label="销售优惠" v-model="formData.I5" :items="items"></fww-select>
								</uni-forms-item>
							</view>
						</template>
					</uni-forms>
				</view>
			</scroll-view>
		</view>
		<!-- placeholder -->
		<view class="placeholder-view" :style="{'--fixed-bottom':btnBottom}">
		</view>
		<!-- btn -->
		<view class="btn-view uni-px-7 fixed-bottom" :style="{'--fixed-bottom':btnBottom}">
			<button class="fww-btn-primary" type="primary" @click="calculatorFn">开始计算</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			type:null,
			btnBottom:'0',
			safeHeight:0,
			isShow:false,
			formData:{
				E1:'',
				E2:'',
				E3:'',
				E4:'',
				I1:'',
				I2:'',
				I3:'',
				I4:'',
				I5:'1.0',
				I6:'',
			},
			items:[
				{
					value:'2.0',
					text:'加价1.0倍'
				},
				{
					value:'1.8',
					text:'加价0.8倍'
				},
				{
					value:'1.6',
					text:'加价0.6倍'
				},
				{
					value:'1.4',
					text:'加价0.4倍'
				},
				{
					value:'1.2',
					text:'加价0.2倍'
				},
				{
					value:'1.1',
					text:'加价0.1倍'
				},
				{
					value:'1.0',
					text:'不加价'
				},
				{
					value:'0.9',
					text:'优惠10%'
				},
				{
					value:'0.8',
					text:'优惠20%'
				},
				{
					value:'0.7',
					text:'优惠30%'
				},
				{
					value:'0.6',
					text:'优惠40%'
				},
				{
					value:'0.5',
					text:'优惠50%'
				},
			]
		};
	},
	onLoad(opt) {
		this.type = opt.type?opt.type:null;
	},
	onReady() {
		this.btnBottom = this.$util.ENV.safeBottom +'px';
		this.safeHeight = this.$util.ENV.safeHeight - 44;
		this.isShow = true;
	},
	methods:{
		calculatorFn(){
			//20230706计算公式：I6 = (I3*I5+I4) - (E1+E2+E3+E4)
			let l = this.$util.arith('+',this.$util.arith('*',this.formData.I3,this.formData.I5),this.formData.I4);
			let r = this.$util.arith('+',this.formData.E1,this.formData.E2,this.formData.E3,this.formData.E4);
			this.formData.I6 = this.$util.arith('-',l,r);
		},
		i2CalculatorFn(){
			this.formData.I2 = this.$util.arith('*',this.formData.I1,0.7);
		},
		i4CalculatorFn(){
			this.formData.I4 = this.$util.arith('*',this.formData.I3,0.3);
		},
	}
};
</script>

<style lang="scss" scoped>
.calculator-view{
	width: 100%;
	background-image: url('https://mp-27d50575-b31c-4f15-a131-86d3e9d61f51.cdn.bspapp.com/cloudstorage/calculator_bg.png');
	background-size: 100% auto;
	.title-view{
		display: flex;
		justify-content: space-between;
		align-items: center;
		color: #fff;
		.title-view-l{
			font-weight: 600;
			font-size: 22px;
		}
	}
	.profit-view{
		background-color: #fff;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		border: 1px solid #4baffe;
		border-radius: 4px;
		margin: 0 30px;
		z-index: 3;
		position: relative;
		.profit-view-t{
			font-size: 20px;
			font-weight: 600;
			letter-spacing: 2px;
			color: #4baffe;
			margin-bottom: 8px;
		}
		.profit-view-b{
			display: flex;
			justify-content: center;
			align-items: flex-end;
			flex-wrap: nowrap;
			.jg{
				font-size: 28px;
				font-weight: bolder;
				letter-spacing: 1px;
				color: #dd524d;
				white-space: nowrap;
			}
			.dw{
				font-size: 16px;
				line-height: 30px;
				margin-left: 4px;
				color: #f0ad4e;
			}
		}
		.profit-view-c{
			font-size: 12px;
			color: #f0ad4e;
			min-height: 16px;
			margin-top: -5px;
			white-space: nowrap;
			font-weight: 600;
		}
	}
}
.calculator-items-view{
	box-sizing: border-box;
	background-color: #fff;
	z-index: 2;
	margin-top: -35px;
	padding-top: 47px;
	border-radius: 4px;
}
.placeholder-view{
	width: 100%;
	box-sizing: border-box;
	height: calc(var(--fixed-bottom) + 61px);
}
.btn-view{
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding-top: 5px;
	padding-bottom: calc(var(--fixed-bottom) + 10px);
	background-color: #fff;
	z-index: 3;
}
</style>
