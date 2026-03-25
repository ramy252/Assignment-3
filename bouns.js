var majorityElement = function (nums) {
  let count = 0;
  let currentNum = null;

  for (let i = 0; i < nums.length; i++) {
    if (count === 0) {
      currentNum = nums[i];
      count = 1;
    } else if (nums[i] === currentNum) {
      count++;
    } else {
      count--;
    }
  }
  return currentNum;
};
let nums = [3, 2, 3];

console.log(majorityElement(nums));
