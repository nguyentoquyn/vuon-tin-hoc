type Values = Record<string, bigint>;
type Expression = (values: Values) => bigint;

function floorDivide(left: bigint, right: bigint) {
  if (right === 0n) throw Error("Không thể chia cho 0.");
  const quotient = left / right;
  return left % right !== 0n && (left < 0n) !== (right < 0n) ? quotient - 1n : quotient;
}

export function compilePythonExpression(source: string, names: string[]): Expression {
  const tokens = source.match(/\d+|[A-Za-z_]\w*|\*\*|\/\/|[()+*%\-]|\S/g) ?? [];
  let position = 0;
  const priority: Record<string, number> = { "+": 1, "-": 1, "*": 2, "//": 2, "%": 2, "**": 4 };

  function expression(minimum = 0): Expression {
    const token = tokens[position++];
    let left: Expression;
    if (token === "+" || token === "-") {
      const operand = expression(3);
      left = (values) => token === "-" ? -operand(values) : operand(values);
    } else if (token === "(") {
      left = expression();
      if (tokens[position++] !== ")") throw Error("Cần đóng ngoặc của phép tính.");
    } else if (token && /^(?:0+|[1-9]\d*)$/.test(token)) {
      const value = BigInt(token);
      left = () => value;
    } else if (names.includes(token)) {
      left = (values) => values[token];
    } else {
      throw Error("Dùng số nguyên, " + names.join(", ") + " và các phép +, −, *, //, %, **.");
    }
    while ((priority[tokens[position]] ?? -1) >= minimum) {
      const operator = tokens[position++];
      const right = expression(priority[operator] + (operator === "**" ? 0 : 1));
      const previous = left;
      left = (values) => {
        const a = previous(values), b = right(values);
        let result: bigint;
        switch (operator) {
          case "+": result = a + b; break;
          case "-": result = a - b; break;
          case "*": result = a * b; break;
          case "//": result = floorDivide(a, b); break;
          case "%": result = a - floorDivide(a, b) * b; break;
          default:
            if (b < 0n || b > 1024n) throw Error("Dùng số mũ nguyên từ 0 đến 1024.");
            if (a.toString().length * Number(b) > 4096) throw Error("Kết quả quá dài. Hãy giảm số mũ.");
            result = a ** b;
        }
        if (result.toString().length > 4096) throw Error("Kết quả quá dài. Hãy dùng phép tính nhỏ hơn.");
        return result;
      };
    }
    return left;
  }
  const evaluate = expression();
  if (position !== tokens.length) throw Error("Kiểm tra lại phép tính và dấu ngoặc.");
  return evaluate;
}

export function readInitialValues(source: string, list: boolean): bigint[] {
  const text = source.trim();
  if (list && (!text.startsWith("[") || !text.endsWith("]"))) throw Error("Nhập danh sách số nguyên, ví dụ [1, 2].");
  const content = list ? text.slice(1, -1).trim() : text;
  if (list && !content) return [];
  const parts = content.split(",").map((part) => part.trim());
  if ((!list && parts.length !== 1) || parts.some((part) => !/^[+-]?(?:0+|[1-9]\d*)$/.test(part))) {
    throw Error(list ? "Danh sách chỉ gồm số nguyên." : "Giá trị khởi tạo phải là số nguyên.");
  }
  return parts.map(BigInt);
}
