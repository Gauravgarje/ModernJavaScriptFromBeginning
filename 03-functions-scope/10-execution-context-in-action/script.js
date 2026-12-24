//  Go to 'sources' tab and add a breakpoint at the first line and step through to see the execution phase in action
const x = 100; // 01_CREATION_PHASE x vairable is allocated memory and stores "undefined" | 02_EXECUTION_PHASE places the value of 100 into x variable
const y = 50; // 01_CREATION_PHASE y vairable is allocated memory and stores "undefined" | 02_EXECUTION_PHASE places the value of 50 into y variable

function getSum(n1, n2) { // 01_CREATION_PHASE getSum() function is allocated memory and stores all the code | 02_EXECUTION_PHASE skips the function because there is nothing to execute
  const sum = n1 + n2; // 03_FUNCTION_EC_CREATION_PHASE n1 and n2 variables are allocated memory and stores "undefined" -> sum variable is allocated memory and stores "undefined" -> n1 and n2 are assigned 100 and 50 -> calculation is done and 150 put into the sum variable -> return tells the function EC to return to the global EC with value of sum 150
  return sum;
}

const sum1 = getSum(x, y); // 01_CREATION_PHASE sum1 vairable is allocated memory and stores "undefined" | 02_EXECUTION_PHASE invokes the getSum() function and creates a new function execution context | 03_FUNCTION_EC_CREATION_PHASE returned sum value is put into the sum1 variable
const sum2 = getSum(10, 5); // 01_CREATION_PHASE sum2 vairable is allocated memory and stores "undefined" | 02_EXECUTION_PHASE invokes the getSum() function and creates a new function execution context | 03_FUNCTION_EC_CREATION_PHASE open another function execution context and do the same thing with different parameters

console.log(sum1, sum2);
