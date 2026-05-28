import { FunctionParams, evaluateFunction } from './validationUtils';

export interface GraphPoint {
  x: number;
  y: number;
}

export function generateGraphPoints(params: FunctionParams, count: number = 200): GraphPoint[] {
  const points: GraphPoint[] = [];
  
  for (let i = 0; i < count; i++) {
    const x = -10 + (20 * i) / (count - 1);
    const y = evaluateFunction(x, params);
    
    // Filter out extremely large values to keep graph readable
    if (Math.abs(y) < 1000) {
      points.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 });
    }
  }
  
  return points;
}

export function getEquationString(params: FunctionParams): string {
  const { type, a, b, c } = params;
  const aStr = a >= 0 ? a.toFixed(2) : a.toFixed(2);
  const bStr = b >= 0 ? `+ ${b.toFixed(2)}` : `${b.toFixed(2)}`;
  const cStr = c >= 0 ? `+ ${c.toFixed(2)}` : `${c.toFixed(2)}`;
  
  switch (type) {
    case 'linear':
      return `f(x) = ${aStr}x ${bStr}`;
    case 'quadratic':
      return `f(x) = ${aStr}x² ${bStr}x ${cStr}`;
    case 'cubic':
      return `f(x) = ${aStr}x³ ${bStr}x`;
    case 'exponential':
      return `f(x) = e^(${aStr}x)`;
    case 'sine':
      return `f(x) = sin(${aStr}x)`;
    default:
      return 'f(x) = ?';
  }
}


