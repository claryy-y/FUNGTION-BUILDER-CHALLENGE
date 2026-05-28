export type FunctionType = 'linear' | 'quadratic' | 'cubic' | 'exponential' | 'sine';

export interface FunctionParams {
  type: FunctionType;
  a: number;
  b: number;
  c: number;
}

export interface Mission {
  id: string;
  text: string;
}

export interface ValidationResult {
  isValid: boolean;
  message: string;
  explanation: string;
  hint?: string;
}

// Evaluate function at a point
export function evaluateFunction(x: number, params: FunctionParams): number;
export function evaluateFunction(type: FunctionType, x: number, a: number, b: number, c: number): number;
export function evaluateFunction(xOrType: number | FunctionType, paramsOrX?: FunctionParams | number, a?: number, b?: number, c?: number): number {
  // Handle both function signatures
  let x: number;
  let type: FunctionType;
  let aVal: number;
  let bVal: number;
  let cVal: number;

  if (typeof xOrType === 'number' && paramsOrX && typeof paramsOrX === 'object' && 'type' in paramsOrX) {
    // First signature: evaluateFunction(x, params)
    x = xOrType;
    const params = paramsOrX as FunctionParams;
    type = params.type;
    aVal = params.a;
    bVal = params.b;
    cVal = params.c;
  } else if (typeof xOrType === 'string' && typeof paramsOrX === 'number') {
    // Second signature: evaluateFunction(type, x, a, b, c)
    type = xOrType as FunctionType;
    x = paramsOrX;
    aVal = a || 0;
    bVal = b || 0;
    cVal = c || 0;
  } else {
    return 0;
  }
  
  try {
    switch (type) {
      case 'linear':
        return aVal * x + bVal;
      case 'quadratic':
        return aVal * x * x + bVal * x + cVal;
      case 'cubic':
        return aVal * x * x * x + bVal * x;
      case 'exponential':
        return Math.exp(aVal * x);
      case 'sine':
        return Math.sin(aVal * x);
      default:
        return 0;
    }
  } catch {
    return NaN;
  }
}

// Generate sample points for validation (x from -5 to 5)
export function generateSamplePoints(params: FunctionParams, count: number = 50): Array<{ x: number; y: number }> {
  const points = [];
  for (let i = 0; i < count; i++) {
    const x = -5 + (10 * i) / (count - 1);
    const y = evaluateFunction(x, params);
    points.push({ x, y });
  }
  return points;
}

// Validate even function: f(x) = f(-x)
export function validateEven(params: FunctionParams): ValidationResult {
  const samples = 20;
  let isEven = true;
  
  for (let i = 1; i < samples; i++) {
    const x = -5 + (10 * i) / samples;
    const fX = evaluateFunction(x, params);
    const fNegX = evaluateFunction(-x, params);
    
    if (Math.abs(fX - fNegX) > 0.001) {
      isEven = false;
      break;
    }
  }
  
  if (isEven) {
    return {
      isValid: true,
      message: '✓ Correct! Even function confirmed.',
      explanation: 'An even function satisfies f(x) = f(-x) for all x in its domain. Your function maintains this property!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not an even function.',
    explanation: 'An even function must satisfy f(x) = f(-x) for all x. Your function does not satisfy this property.',
    hint: 'Try adjusting your parameters so that the function is symmetric about the y-axis.'
  };
}

// Validate odd function: f(-x) = -f(x)
export function validateOdd(params: FunctionParams): ValidationResult {
  const samples = 20;
  let isOdd = true;
  
  for (let i = 1; i < samples; i++) {
    const x = -5 + (10 * i) / samples;
    const fX = evaluateFunction(x, params);
    const fNegX = evaluateFunction(-x, params);
    
    if (Math.abs(fNegX + fX) > 0.001) {
      isOdd = false;
      break;
    }
  }
  
  if (isOdd) {
    return {
      isValid: true,
      message: '✓ Correct! Odd function confirmed.',
      explanation: 'An odd function satisfies f(-x) = -f(x) for all x in its domain. Your function has point symmetry about the origin!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not an odd function.',
    explanation: 'An odd function must satisfy f(-x) = -f(x) for all x. Your function does not have this property.',
    hint: 'Try adjusting parameters to create point symmetry about the origin. Linear functions with b=0 work well.'
  };
}

// Validate strictly decreasing function
export function validateDecreasing(params: FunctionParams): ValidationResult {
  const { type, a } = params;
  
  // For linear functions, just check if a < 0
  if (type === 'linear') {
    if (a < 0) {
      return {
        isValid: true,
        message: '✓ Correct! Strictly decreasing function confirmed.',
        explanation: 'A linear function f(x) = ax + b is strictly decreasing when a < 0. Your function decreases consistently!'
      };
    } else {
      return {
        isValid: false,
        message: '✗ Not strictly decreasing.',
        explanation: 'For a linear function to be strictly decreasing, the coefficient a must be negative.',
        hint: 'Try decreasing the value of parameter a to make it negative.'
      };
    }
  }
  
  // For other types, check if f(x[i+1]) < f(x[i]) for all sample points
  const samples = 30;
  let isDecreasing = true;
  
  for (let i = 0; i < samples - 1; i++) {
    const x1 = -5 + (10 * i) / samples;
    const x2 = -5 + (10 * (i + 1)) / samples;
    const y1 = evaluateFunction(x1, params);
    const y2 = evaluateFunction(x2, params);
    
    if (y2 >= y1 - 0.0001) {
      isDecreasing = false;
      break;
    }
  }
  
  if (isDecreasing) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly decreasing function confirmed.',
      explanation: 'A strictly decreasing function satisfies f(x) > f(y) whenever x < y. Your function decreases consistently across the domain!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not strictly decreasing.',
    explanation: 'For a function to be strictly decreasing, each successive output must be less than the previous one.',
    hint: 'Check your parameters. For exponential functions, try adjusting a to be negative. For others, ensure monotonic decrease.'
  };
}

// Validate strictly increasing function
export function validateIncreasing(params: FunctionParams): ValidationResult {
  const { type, a } = params;
  
  // For linear functions, just check if a > 0
  if (type === 'linear') {
    if (a > 0) {
      return {
        isValid: true,
        message: '✓ Correct! Strictly increasing function confirmed.',
        explanation: 'A linear function f(x) = ax + b is strictly increasing when a > 0. Your function increases consistently!'
      };
    } else {
      return {
        isValid: false,
        message: '✗ Not strictly increasing.',
        explanation: 'For a linear function to be strictly increasing, the coefficient a must be positive.',
        hint: 'Try increasing the value of parameter a to make it positive.'
      };
    }
  }
  
  // For other types, check if f(x[i+1]) > f(x[i]) for all sample points
  const samples = 30;
  let isIncreasing = true;
  
  for (let i = 0; i < samples - 1; i++) {
    const x1 = -5 + (10 * i) / samples;
    const x2 = -5 + (10 * (i + 1)) / samples;
    const y1 = evaluateFunction(x1, params);
    const y2 = evaluateFunction(x2, params);
    
    if (y2 <= y1 + 0.0001) {
      isIncreasing = false;
      break;
    }
  }
  
  if (isIncreasing) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly increasing function confirmed.',
      explanation: 'A strictly increasing function satisfies f(x) < f(y) whenever x < y. Your function increases consistently across the domain!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not strictly increasing.',
    explanation: 'For a function to be strictly increasing, each successive output must be greater than the previous one.',
    hint: 'Check your parameters. For exponential functions, try adjusting a to be positive. For others, ensure monotonic growth.'
  };
}

// Validate injective function (one-to-one)
export function validateInjective(params: FunctionParams): ValidationResult {
  const samples = 40;
  const outputs = new Map<string, number[]>();
  
  for (let i = 0; i < samples; i++) {
    const x = -5 + (10 * i) / (samples - 1);
    const y = evaluateFunction(x, params);
    const yRounded = Math.round(y * 1000) / 1000; // Round to 3 decimals
    
    if (!outputs.has(yRounded.toString())) {
      outputs.set(yRounded.toString(), []);
    }
    outputs.get(yRounded.toString())!.push(x);
  }
  
  // Check if any output appears more than once with different inputs
  let isInjective = true;
  for (const xValues of outputs.values()) {
    if (xValues.length > 1) {
      // Check if the x values are actually different
      const spread = Math.max(...xValues) - Math.min(...xValues);
      if (spread > 0.1) {
        isInjective = false;
        break;
      }
    }
  }
  
  if (isInjective) {
    return {
      isValid: true,
      message: '✓ Correct! Injective function confirmed.',
      explanation: 'An injective (one-to-one) function maps each unique input to a unique output. No two different x values produce the same y value in your function!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not an injective function.',
    explanation: 'An injective function requires that different inputs produce different outputs (no horizontal line intersects the graph more than once).',
    hint: 'Consider using a strictly monotonic function (always increasing or always decreasing) which is guaranteed to be injective.'
  };
}

// Validate bijective function (one-to-one and onto)
export function validateBijective(params: FunctionParams): ValidationResult {
  const { type, a } = params;
  
  // First check if injective
  const injectiveResult = validateInjective(params);
  if (!injectiveResult.isValid) {
    return {
      isValid: false,
      message: '✗ Not bijective.',
      explanation: 'A bijective function must be both injective (one-to-one) and surjective (onto). Your function is not injective.',
      hint: 'First, make your function injective, then ensure it covers the entire codomain ℝ.'
    };
  }
  
  // Check surjectivity based on function type
  if (type === 'linear') {
    if (a !== 0) {
      return {
        isValid: true,
        message: '✓ Correct! Bijective function confirmed.',
        explanation: 'A linear function f(x) = ax + b is bijective from ℝ to ℝ when a ≠ 0. Your function is both injective and surjective!'
      };
    }
  } else if (type === 'cubic') {
    // Cubic of form ax³ + bx is bijective if strictly monotonic
    const samples = 30;
    let isMonotonic = true;
    
    for (let i = 0; i < samples - 1; i++) {
      const x1 = -5 + (10 * i) / samples;
      const x2 = -5 + (10 * (i + 1)) / samples;
      const y1 = evaluateFunction(x1, params);
      const y2 = evaluateFunction(x2, params);
      
      if (a > 0 && y2 <= y1) {
        isMonotonic = false;
        break;
      }
      if (a < 0 && y2 >= y1) {
        isMonotonic = false;
        break;
      }
    }
    
    if (isMonotonic && a !== 0) {
      return {
        isValid: true,
        message: '✓ Correct! Bijective function confirmed.',
        explanation: 'A cubic function of the form ax³ + bx is bijective from ℝ to ℝ when strictly monotonic (a ≠ 0). Your function maps all real numbers to all real numbers!'
      };
    }
  }
  
  return {
    isValid: false,
    message: '✗ Not bijective.',
    explanation: 'For a function to be bijective, it must be injective (one-to-one) and surjective (onto). Quadratic functions cannot be bijective on ℝ, and other types require specific conditions.',
    hint: 'Use a linear function with a ≠ 0, or a cubic function ax³ + bx with a ≠ 0 and monotonic behavior.'
  };
}

// Validate function passes through origin: f(0) = 0
export function validateOrigin(params: FunctionParams): ValidationResult {
  const y = evaluateFunction(0, params);
  
  if (Math.abs(y) < 0.001) {
    return {
      isValid: true,
      message: '✓ Correct! Function passes through origin.',
      explanation: 'Your function satisfies f(0) = 0, passing through the origin point (0, 0)!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Does not pass through origin.',
    explanation: 'For a function to pass through the origin, it must satisfy f(0) = 0.',
    hint: `Your function evaluates to f(0) = ${y.toFixed(2)}. Try setting parameter b to 0.`
  };
}

// Validate function is NOT injective (has repeated output values)
export function validateNotInjective(params: FunctionParams): ValidationResult {
  const samples = 40;
  const outputs = new Map<string, number[]>();
  
  for (let i = 0; i < samples; i++) {
    const x = -5 + (10 * i) / (samples - 1);
    const y = evaluateFunction(x, params);
    const yRounded = Math.round(y * 1000) / 1000;
    
    if (!outputs.has(yRounded.toString())) {
      outputs.set(yRounded.toString(), []);
    }
    outputs.get(yRounded.toString())!.push(x);
  }
  
  // Check if at least one output appears more than once with different inputs
  let isNotInjective = false;
  for (const xValues of outputs.values()) {
    if (xValues.length > 1) {
      const spread = Math.max(...xValues) - Math.min(...xValues);
      if (spread > 0.1) {
        isNotInjective = true;
        break;
      }
    }
  }
  
  if (isNotInjective) {
    return {
      isValid: true,
      message: '✓ Correct! Function is not injective.',
      explanation: 'Your function is not one-to-one; at least two different x values produce the same y value. Perfect!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Function is injective.',
    explanation: 'A function that is not injective must have at least two different inputs mapping to the same output.',
    hint: 'Try a quadratic function like f(x) = x² which naturally produces repeated output values.'
  };
}

// Validate periodic function (repeating pattern)
export function validatePeriodic(params: FunctionParams): ValidationResult {
  const { type } = params;
  
  // Only sine and cosine functions are naturally periodic
  if (type === 'sine') {
    return {
      isValid: true,
      message: '✓ Correct! Periodic function confirmed.',
      explanation: 'Sine functions are periodic with period 2π/|a|. Your function repeats its values at regular intervals!'
    };
  }
  
  return {
    isValid: false,
    message: '✗ Not a periodic function.',
    explanation: 'A periodic function repeats its values at regular intervals. Linear, quadratic, cubic, and exponential functions are not periodic.',
    hint: 'Select the Sine function template and any non-zero value of a to create a periodic function.'
  };
}

// ============================================
// LINEAR FUNCTION VALIDATIONS
// ============================================

function validateLinIncreasing(params: FunctionParams): ValidationResult {
  if (params.a > 0) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly increasing linear function.',
      explanation: 'A linear function f(x) = ax + b is strictly increasing when a > 0. Your function increases consistently!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not strictly increasing.',
    explanation: 'For strictly increasing, the slope a must be positive.',
    hint: `Your slope is a = ${params.a}. Try increasing it above 0.`
  };
}

function validateLinDecreasing(params: FunctionParams): ValidationResult {
  if (params.a < 0) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly decreasing linear function.',
      explanation: 'A linear function f(x) = ax + b is strictly decreasing when a < 0. Your function decreases consistently!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not strictly decreasing.',
    explanation: 'For strictly decreasing, the slope a must be negative.',
    hint: `Your slope is a = ${params.a}. Try decreasing it below 0.`
  };
}

function validateLinBijective(params: FunctionParams): ValidationResult {
  if (params.a !== 0) {
    return {
      isValid: true,
      message: '✓ Correct! Bijective linear function.',
      explanation: 'A linear function f(x) = ax + b is bijective from ℝ to ℝ when a ≠ 0. Every real number is mapped to exactly one unique real number!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not bijective.',
    explanation: 'For a linear function to be bijective, the slope a must be non-zero (a ≠ 0).',
    hint: `Your slope is a = ${params.a}. Make it any non-zero value.`
  };
}

function validateLinOrigin(params: FunctionParams): ValidationResult {
  if (Math.abs(params.b) < 0.001) {
    return {
      isValid: true,
      message: '✓ Correct! Linear function passes through origin.',
      explanation: 'Your linear function f(x) = ax + b passes through (0, 0) because b = 0!'
    };
  }
  return {
    isValid: false,
    message: '✗ Does not pass through origin.',
    explanation: 'For a linear function to pass through the origin, b must equal 0.',
    hint: `Your y-intercept is b = ${params.b}. Set it to 0.`
  };
}

function validateLinNegSlopePosIntercept(params: FunctionParams): ValidationResult {
  if (params.a < 0 && params.b > 0) {
    return {
      isValid: true,
      message: '✓ Correct! Negative slope and positive y-intercept.',
      explanation: 'Your linear function has a < 0 (negative slope) and b > 0 (positive y-intercept). Perfect!'
    };
  }
  return {
    isValid: false,
    message: '✗ Conditions not satisfied.',
    explanation: 'You need a < 0 (negative slope) AND b > 0 (positive y-intercept).',
    hint: `Currently a = ${params.a} and b = ${params.b}. Make a negative and b positive.`
  };
}

// ============================================
// QUADRATIC FUNCTION VALIDATIONS
// ============================================

function validateQuadEven(params: FunctionParams): ValidationResult {
  if (Math.abs(params.b) < 0.001) {
    return {
      isValid: true,
      message: '✓ Correct! Even quadratic function.',
      explanation: 'A quadratic f(x) = ax² + bx + c is even when b = 0, making it symmetric about the y-axis!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not an even quadratic.',
    explanation: 'For a quadratic to be even, the linear coefficient b must equal 0.',
    hint: `Your b = ${params.b}. Set it to 0.`
  };
}

function validateQuadUpward(params: FunctionParams): ValidationResult {
  if (params.a > 0) {
    return {
      isValid: true,
      message: '✓ Correct! Parabola opens upward.',
      explanation: 'A quadratic f(x) = ax² + bx + c opens upward when a > 0, creating a cup shape!'
    };
  }
  return {
    isValid: false,
    message: '✗ Does not open upward.',
    explanation: 'For the parabola to open upward, the coefficient a must be positive.',
    hint: `Your a = ${params.a}. Make it positive.`
  };
}

function validateQuadDownward(params: FunctionParams): ValidationResult {
  if (params.a < 0) {
    return {
      isValid: true,
      message: '✓ Correct! Parabola opens downward.',
      explanation: 'A quadratic f(x) = ax² + bx + c opens downward when a < 0, creating a cap shape!'
    };
  }
  return {
    isValid: false,
    message: '✗ Does not open downward.',
    explanation: 'For the parabola to open downward, the coefficient a must be negative.',
    hint: `Your a = ${params.a}. Make it negative.`
  };
}

function validateQuadVertexOrigin(params: FunctionParams): ValidationResult {
  if (Math.abs(params.b) < 0.001 && Math.abs(params.c) < 0.001) {
    return {
      isValid: true,
      message: '✓ Correct! Vertex at origin.',
      explanation: 'Your quadratic f(x) = ax² has its vertex at (0, 0) because b = 0 and c = 0!'
    };
  }
  return {
    isValid: false,
    message: '✗ Vertex not at origin.',
    explanation: 'For the vertex to be at the origin, both b and c must equal 0.',
    hint: `Currently b = ${params.b} and c = ${params.c}. Set both to 0.`
  };
}

function validateQuadNotInjective(params: FunctionParams): ValidationResult {
  if (params.a !== 0) {
    return {
      isValid: true,
      message: '✓ Correct! Quadratic is not injective.',
      explanation: 'Any quadratic function with a ≠ 0 is not injective—the parabola fails the horizontal line test!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not a valid quadratic.',
    explanation: 'For a quadratic to be non-injective, the coefficient a must be non-zero.',
    hint: `Your a = ${params.a}. Make it any non-zero value.`
  };
}

// ============================================
// CUBIC FUNCTION VALIDATIONS
// ============================================

function validateCubOdd(params: FunctionParams): ValidationResult {
  // Cubic ax³ + bx is always odd (only odd powers)
  return {
    isValid: true,
    message: '✓ Correct! Cubic is always odd.',
    explanation: 'The cubic function f(x) = ax³ + bx contains only odd-powered terms, so it is always an odd function (f(-x) = -f(x))!'
  };
}

function validateCubIncreasing(params: FunctionParams): ValidationResult {
  if (params.a > 0) {
    // Check derivative: f'(x) = 3ax² + b > 0 for all x
    // This is true when 3ax² + b > 0 for all x
    // For a > 0, this means b ≥ 0, or if b < 0, the minimum value must still be > 0
    if (params.b >= 0 || (params.b < 0 && 3 * params.a * 0 + params.b >= -0.0001)) {
      const samples = 30;
      let isIncreasing = true;
      
      for (let i = 0; i < samples - 1; i++) {
        const x1 = -5 + (10 * i) / samples;
        const x2 = -5 + (10 * (i + 1)) / samples;
        const y1 = evaluateFunction(x1, params);
        const y2 = evaluateFunction(x2, params);
        
        if (y2 <= y1 + 0.0001) {
          isIncreasing = false;
          break;
        }
      }
      
      if (isIncreasing) {
        return {
          isValid: true,
          message: '✓ Correct! Strictly increasing cubic.',
          explanation: 'Your cubic function is strictly increasing across its domain—the derivative is always positive!'
        };
      }
    }
  }
  return {
    isValid: false,
    message: '✗ Not strictly increasing.',
    explanation: 'For a cubic to be strictly increasing, check that it only goes upward.',
    hint: `Try setting a > 0 and adjusting b so the function is monotonically increasing.`
  };
}

function validateCubDecreasing(params: FunctionParams): ValidationResult {
  if (params.a < 0) {
    const samples = 30;
    let isDecreasing = true;
    
    for (let i = 0; i < samples - 1; i++) {
      const x1 = -5 + (10 * i) / samples;
      const x2 = -5 + (10 * (i + 1)) / samples;
      const y1 = evaluateFunction(x1, params);
      const y2 = evaluateFunction(x2, params);
      
      if (y2 >= y1 - 0.0001) {
        isDecreasing = false;
        break;
      }
    }
    
    if (isDecreasing) {
      return {
        isValid: true,
        message: '✓ Correct! Strictly decreasing cubic.',
        explanation: 'Your cubic function is strictly decreasing across its domain—the derivative is always negative!'
      };
    }
  }
  return {
    isValid: false,
    message: '✗ Not strictly decreasing.',
    explanation: 'For a cubic to be strictly decreasing, it must only go downward.',
    hint: `Try setting a < 0 to make the leading coefficient negative.`
  };
}

function validateCubOrigin(params: FunctionParams): ValidationResult {
  // Cubic ax³ + bx always passes through origin since f(0) = 0
  return {
    isValid: true,
    message: '✓ Correct! Cubic passes through origin.',
    explanation: 'Any cubic of the form f(x) = ax³ + bx automatically passes through (0, 0) since f(0) = 0!'
  };
}

function validateCubBijective(params: FunctionParams): ValidationResult {
  if (params.a !== 0) {
    const samples = 30;
    let isMonotonic = true;
    
    for (let i = 0; i < samples - 1; i++) {
      const x1 = -5 + (10 * i) / samples;
      const x2 = -5 + (10 * (i + 1)) / samples;
      const y1 = evaluateFunction(x1, params);
      const y2 = evaluateFunction(x2, params);
      
      if (params.a > 0 && y2 <= y1) {
        isMonotonic = false;
        break;
      }
      if (params.a < 0 && y2 >= y1) {
        isMonotonic = false;
        break;
      }
    }
    
    if (isMonotonic) {
      return {
        isValid: true,
        message: '✓ Correct! Bijective cubic function.',
        explanation: 'Your cubic function is strictly monotonic, making it bijective from ℝ to ℝ. Every real number maps to exactly one unique real number!'
      };
    }
  }
  return {
    isValid: false,
    message: '✗ Not bijective.',
    explanation: 'For a cubic to be bijective, it must be strictly monotonic (always increasing or always decreasing).',
    hint: `Ensure a ≠ 0 and the function is monotonic across the domain.`
  };
}

// ============================================
// SINE FUNCTION VALIDATIONS
// ============================================

function validateSineOdd(params: FunctionParams): ValidationResult {
  // sin(ax) is always odd
  return {
    isValid: true,
    message: '✓ Correct! Sine is always odd.',
    explanation: 'The sine function f(x) = sin(ax) is always odd because sin(-θ) = -sin(θ) for any θ!'
  };
}

function validateSinePeriodic(params: FunctionParams): ValidationResult {
  // All sine functions are periodic
  if (params.a !== 0) {
    return {
      isValid: true,
      message: '✓ Correct! Sine is periodic.',
      explanation: `Your sine function has period 2π/|${params.a}| ≈ ${(2 * Math.PI / Math.abs(params.a)).toFixed(2)}. It repeats at regular intervals!`
    };
  }
  return {
    isValid: false,
    message: '✗ Not a valid sine.',
    explanation: 'The parameter a must be non-zero for a sine function.',
    hint: `Set a to any non-zero value.`
  };
}

function validateSinePeriodPi(params: FunctionParams): ValidationResult {
  // Period = 2π/|a| = π means |a| = 2
  if (Math.abs(Math.abs(params.a) - 2) < 0.1) {
    return {
      isValid: true,
      message: '✓ Correct! Period is π.',
      explanation: `Your sine function has period 2π/|${params.a}| = π. The period matches perfectly!`
    };
  }
  return {
    isValid: false,
    message: '✗ Period is not π.',
    explanation: 'For period = π, we need 2π/|a| = π, which means |a| = 2.',
    hint: `Set a = 2 or a = -2.`
  };
}

function validateSineNotInjective(params: FunctionParams): ValidationResult {
  // All sine functions are not injective
  return {
    isValid: true,
    message: '✓ Correct! Sine is not injective.',
    explanation: 'The sine function is not one-to-one—many different x values produce the same y value. It fails the horizontal line test!'
  };
}

function validateSineHighFrequency(params: FunctionParams): ValidationResult {
  // Higher frequency means |a| > 1
  if (Math.abs(params.a) > 1.05) {
    return {
      isValid: true,
      message: '✓ Correct! Higher frequency than sin(x).',
      explanation: `Your sine function f(x) = sin(${params.a}x) oscillates faster than sin(x) because |a| = ${Math.abs(params.a)} > 1!`
    };
  }
  return {
    isValid: false,
    message: '✗ Frequency not higher.',
    explanation: 'For higher frequency than sin(x), the coefficient a must satisfy |a| > 1.',
    hint: `Your |a| = ${Math.abs(params.a)}. Increase it above 1.`
  };
}

// ============================================
// EXPONENTIAL FUNCTION VALIDATIONS
// ============================================

function validateExpIncreasing(params: FunctionParams): ValidationResult {
  if (params.a > 0) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly increasing exponential.',
      explanation: 'The exponential function f(x) = e^(ax) is strictly increasing when a > 0. It grows faster as x increases!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not strictly increasing.',
    explanation: 'For exponential to be strictly increasing, the exponent coefficient a must be positive.',
    hint: `Your a = ${params.a}. Make it positive.`
  };
}

function validateExpDecreasing(params: FunctionParams): ValidationResult {
  if (params.a < 0) {
    return {
      isValid: true,
      message: '✓ Correct! Strictly decreasing exponential.',
      explanation: 'The exponential function f(x) = e^(ax) is strictly decreasing when a < 0. It decays as x increases!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not strictly decreasing.',
    explanation: 'For exponential to be strictly decreasing, the exponent coefficient a must be negative.',
    hint: `Your a = ${params.a}. Make it negative.`
  };
}

function validateExpInjective(params: FunctionParams): ValidationResult {
  if (params.a !== 0) {
    return {
      isValid: true,
      message: '✓ Correct! Injective exponential.',
      explanation: 'The exponential function f(x) = e^(ax) is injective (one-to-one) whenever a ≠ 0. Different x values always give different y values!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not injective.',
    explanation: 'For exponential to be injective, a must be non-zero.',
    hint: `Your a = ${params.a}. Make it any non-zero value.`
  };
}

function validateExpBijective(params: FunctionParams): ValidationResult {
  if (params.a !== 0) {
    return {
      isValid: true,
      message: '✓ Correct! Bijective exponential.',
      explanation: 'The exponential function f(x) = e^(ax) is bijective from ℝ to (0, ∞) when a ≠ 0. It maps all real numbers to all positive real numbers!'
    };
  }
  return {
    isValid: false,
    message: '✗ Not bijective.',
    explanation: 'For exponential to be bijective from ℝ to (0, ∞), a must be non-zero.',
    hint: `Your a = ${params.a}. Make it any non-zero value.`
  };
}

function validateExpOriginOne(params: FunctionParams): ValidationResult {
  // e^(a*0) = e^0 = 1, so always passes through (0,1)
  return {
    isValid: true,
    message: '✓ Correct! Passes through (0, 1).',
    explanation: 'Any exponential function f(x) = e^(ax) automatically passes through (0, 1) since e^0 = 1!'
  };
}

// ============================================
// MAIN VALIDATION DISPATCHER
// ============================================

export function validateMission(params: FunctionParams, mission: Mission): ValidationResult {
  switch (mission.id) {
    // Linear missions
    case 'lin_1': return validateLinIncreasing(params);
    case 'lin_2': return validateLinDecreasing(params);
    case 'lin_3': return validateLinBijective(params);
    case 'lin_4': return validateLinOrigin(params);
    case 'lin_5': return validateLinNegSlopePosIntercept(params);
    
    // Quadratic missions
    case 'quad_1': return validateQuadEven(params);
    case 'quad_2': return validateQuadUpward(params);
    case 'quad_3': return validateQuadDownward(params);
    case 'quad_4': return validateQuadVertexOrigin(params);
    case 'quad_5': return validateQuadNotInjective(params);
    
    // Cubic missions
    case 'cub_1': return validateCubOdd(params);
    case 'cub_2': return validateCubIncreasing(params);
    case 'cub_3': return validateCubDecreasing(params);
    case 'cub_4': return validateCubOrigin(params);
    case 'cub_5': return validateCubBijective(params);
    
    // Sine missions
    case 'sin_1': return validateSineOdd(params);
    case 'sin_2': return validateSinePeriodic(params);
    case 'sin_3': return validateSinePeriodPi(params);
    case 'sin_4': return validateSineNotInjective(params);
    case 'sin_5': return validateSineHighFrequency(params);
    
    // Exponential missions
    case 'exp_1': return validateExpIncreasing(params);
    case 'exp_2': return validateExpDecreasing(params);
    case 'exp_3': return validateExpInjective(params);
    case 'exp_4': return validateExpBijective(params);
    case 'exp_5': return validateExpOriginOne(params);
    
    default:
      return {
        isValid: false,
        message: 'Unknown mission',
        explanation: 'An error occurred during validation.'
      };
  }
}
