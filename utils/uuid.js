function ran( ) {
	return ( ( ( 1 + Math.random( ) ) * 0x10000 ) | 0 ).toString( 16 ).substring( 1 );
}
/**
 * 随机串
 * @author 王小天
 */
const uuid = ()=>{
	return ( ( ( new Date( ).getTime( ) ).toString( 36 ).substring( 1 ) ) +'-'+ ran( ) +'-'+ ran( ) );
}
export default {
	uuid
}