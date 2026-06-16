const {add, subtract} = require ("../math.js");
module.exports = {add}
const result = () => {
	console.log("------------");
	console.log(add(50, 50));
	console.log("------------");
	module.exports={add}
};