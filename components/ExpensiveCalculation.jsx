import { useMemo } from "react";

function expensiveCalculation(num) {
  console.log("Тяжёлое вычисление...");
  let result = 0;

  for (let i = 0; i < 1_000_000; i++) {
    result += num;
  }

  return result;
}

export const ExpensiveCalculation = ({ number }) => {
  const calculatedValue = useMemo(() => {
    return expensiveCalculation(number);
  }, [number]);

  return (
    <div>
      <h3>Результат сложного вычисления</h3>
      <p>{calculatedValue}</p>
    </div>
  );
};
